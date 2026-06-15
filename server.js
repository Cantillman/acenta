const crypto = require("node:crypto");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { URL } = require("node:url");

const ROOT_DIR = __dirname;
const DATA_DIR = path.join(ROOT_DIR, "data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");
const PRODUCTS_FILE = path.join(DATA_DIR, "products.json");
const SETTINGS_FILE = path.join(DATA_DIR, "settings.json");

loadEnv(path.join(ROOT_DIR, ".env"));

const PORT = Number(process.env.PORT || 8787);
const HOST = process.env.HOST || "127.0.0.1";
const PAYMENT_PROVIDER = (process.env.PAYMENT_PROVIDER || "mock").toLowerCase();
const IYZICO_BASE_URL = process.env.IYZICO_BASE_URL || "https://sandbox-api.iyzipay.com";
const PUBLIC_BASE_URL = (process.env.PUBLIC_BASE_URL || `http://localhost:${PORT}`).replace(/\/$/, "");
const BODY_LIMIT = 15 * 1024 * 1024;

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mp4": "video/mp4",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webm": "video/webm",
};

ensureDataFiles();

const server = http.createServer(async (request, response) => {
  try {
    const requestUrl = new URL(request.url, `http://${request.headers.host || "localhost"}`);

    if (requestUrl.pathname.startsWith("/api/")) {
      await handleApi(request, response, requestUrl);
      return;
    }

    serveStatic(requestUrl.pathname, response);
  } catch (error) {
    const statusCode = error.statusCode || 500;
    sendJson(response, statusCode, {
      ok: false,
      message: statusCode === 500 ? "Sunucu tarafında beklenmeyen bir hata oluştu." : error.message,
    });
    if (statusCode === 500) console.error(error);
  }
});

if (require.main === module) {
  server.listen(PORT, HOST, () => {
    console.log(`NovaMart yayına hazırlık sunucusu: http://${HOST}:${PORT}`);
    console.log(`Ödeme modu: ${PAYMENT_PROVIDER}`);
  });
}

module.exports = {
  calculateCart,
  publicOrder,
  server,
};

async function handleApi(request, response, requestUrl) {
  const { pathname } = requestUrl;

  if (request.method === "GET" && pathname === "/api/health") {
    sendJson(response, 200, {
      ok: true,
      provider: PAYMENT_PROVIDER,
      now: new Date().toISOString(),
    });
    return;
  }

  const orderMatch = pathname.match(/^\/api\/orders\/([^/]+)$/);
  if (request.method === "GET" && orderMatch) {
    const order = findOrder(orderMatch[1]);
    if (!order) throw httpError(404, "Sipariş bulunamadı.");
    sendJson(response, 200, { ok: true, order: publicOrder(order) });
    return;
  }

  if (request.method === "POST" && pathname === "/api/orders") {
    const payload = await parseBody(request);
    const order = createOrder(payload, normalizePaymentMethod(payload.paymentMethod || "manual"));
    sendJson(response, 201, { ok: true, order: publicOrder(order) });
    return;
  }

  if (request.method === "POST" && pathname === "/api/payments/iyzico/initialize") {
    const payload = await parseBody(request);
    const result = await initializeCreditCardPayment(request, payload);
    sendJson(response, 200, result);
    return;
  }

  if (request.method === "POST" && pathname === "/api/payments/iyzico/callback") {
    const payload = await parseBody(request);
    const result = await completeIyzicoPayment(payload);
    redirect(response, `/payment-result.html?orderId=${encodeURIComponent(result.orderId)}`);
    return;
  }

  if (request.method === "POST" && pathname === "/api/payments/mock/approve") {
    const payload = await parseBody(request);
    const order = approveMockPayment(payload.orderId);
    sendJson(response, 200, { ok: true, order: publicOrder(order) });
    return;
  }

  throw httpError(404, "API adresi bulunamadı.");
}

async function initializeCreditCardPayment(request, payload) {
  if (PAYMENT_PROVIDER === "mock") {
    const order = createOrder(payload, "credit_card", { provider: "mock" });
    return {
      ok: true,
      provider: "mock",
      orderId: order.id,
      paymentPageUrl: `/payment-result.html?orderId=${encodeURIComponent(order.id)}&mock=1`,
    };
  }

  if (PAYMENT_PROVIDER !== "iyzico") {
    throw httpError(503, "PAYMENT_PROVIDER mock veya iyzico olmalı.");
  }

  assertIyzicoReady();

  const order = createOrder(payload, "credit_card", { provider: "iyzico" });
  const checkoutRequest = buildIyzicoCheckoutRequest(request, order);
  const iyzicoResponse = await iyzicoPost(
    "/payment/iyzipos/checkoutform/initialize/auth/ecom",
    checkoutRequest,
  );

  if (iyzicoResponse.status !== "success" || !iyzicoResponse.paymentPageUrl) {
    updateOrder(order.id, (draft) => ({
      ...draft,
      status: "Ödeme başlatılamadı",
      paymentStatus: "failed",
      payment: {
        ...draft.payment,
        lastError: iyzicoResponse.errorMessage || "iyzico ödeme sayfası oluşturulamadı.",
        rawStatus: iyzicoResponse.status,
      },
    }));
    throw httpError(502, iyzicoResponse.errorMessage || "Ödeme sayfası oluşturulamadı.");
  }

  const updatedOrder = updateOrder(order.id, (draft) => ({
    ...draft,
    payment: {
      ...draft.payment,
      token: iyzicoResponse.token,
      paymentPageUrl: iyzicoResponse.paymentPageUrl,
    },
  }));

  return {
    ok: true,
    provider: "iyzico",
    orderId: updatedOrder.id,
    paymentPageUrl: iyzicoResponse.paymentPageUrl,
  };
}

async function completeIyzicoPayment(payload) {
  const token = String(payload.token || "").trim();
  if (!token) throw httpError(400, "iyzico callback token bilgisi eksik.");

  const order = readOrders().find((item) => item.payment?.token === token);
  if (!order) throw httpError(404, "Ödeme token bilgisine bağlı sipariş bulunamadı.");

  const retrieveResponse = await iyzicoPost("/payment/iyzipos/checkoutform/auth/ecom/detail", {
    locale: "tr",
    conversationId: order.id,
    token,
  });

  const paid = retrieveResponse.status === "success"
    && retrieveResponse.paymentStatus === "SUCCESS"
    && Number(retrieveResponse.fraudStatus) === 1;

  const updatedOrder = updateOrder(order.id, (draft) => ({
    ...draft,
    status: paid ? "Hazırlanıyor" : "Ödeme incelemede",
    paymentStatus: paid ? "paid" : "review",
    payment: {
      ...draft.payment,
      retrieveStatus: retrieveResponse.status,
      paymentStatus: retrieveResponse.paymentStatus,
      fraudStatus: retrieveResponse.fraudStatus,
      paidAt: paid ? new Date().toISOString() : draft.payment?.paidAt,
      rawConversationId: retrieveResponse.conversationId,
    },
  }));

  return { orderId: updatedOrder.id, paid };
}

function approveMockPayment(orderId) {
  const order = findOrder(orderId);
  if (!order) throw httpError(404, "Sipariş bulunamadı.");
  if (order.payment?.provider !== "mock") throw httpError(400, "Bu sipariş mock ödeme modunda değil.");

  return updateOrder(order.id, (draft) => ({
    ...draft,
    status: "Hazırlanıyor",
    paymentStatus: "paid",
    payment: {
      ...draft.payment,
      paidAt: draft.payment?.paidAt || new Date().toISOString(),
    },
  }));
}

function createOrder(payload, paymentMethod, paymentDefaults = {}) {
  const calculation = calculateCart(payload.items, payload.coupon);
  const now = new Date().toISOString();
  const order = {
    id: createOrderId(),
    createdAt: now,
    updatedAt: now,
    customer: normalizeCustomer(payload.customer),
    delivery: String(payload.delivery || "Standart kargo"),
    paymentMethod,
    paymentStatus: paymentMethod === "credit_card" ? "waiting" : "manual_waiting",
    status: paymentMethod === "credit_card" ? "Ödeme bekleniyor" : "Yeni sipariş",
    coupon: calculation.coupon,
    lines: calculation.lines,
    totals: calculation.totals,
    payment: {
      provider: paymentDefaults.provider || (paymentMethod === "credit_card" ? PAYMENT_PROVIDER : "manual"),
    },
  };

  const orders = readOrders();
  orders.unshift(order);
  writeJson(ORDERS_FILE, orders);
  return order;
}

function calculateCart(items = [], coupon = "") {
  if (!Array.isArray(items) || !items.length) {
    throw httpError(400, "Sipariş için sepette en az bir ürün olmalı.");
  }

  const products = readProducts();
  const productById = new Map(products.map((product) => [String(product.id), product]));
  const lines = items.map((item) => {
    const id = String(item.id || "").trim();
    const qty = Math.max(Number.parseInt(item.qty, 10) || 0, 0);
    const product = productById.get(id);

    if (!id || !product) throw httpError(400, "Sepette yayındaki katalogda olmayan ürün var.");
    if (!qty) throw httpError(400, `${product.name} için geçerli adet girilmeli.`);
    if (Number(product.stock) < qty) throw httpError(409, `${product.name} için stok yetersiz.`);

    return {
      productId: product.id,
      name: product.name,
      category: product.category,
      qty,
      unitPrice: Number(product.price),
      lineTotal: Number(product.price) * qty,
    };
  });

  const settings = readSettings();
  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);
  const activeCoupon = String(settings.couponCode || "").trim().toUpperCase();
  const requestedCoupon = String(coupon || "").trim().toUpperCase();
  const discountRate = Math.min(Math.max(Number(settings.couponDiscount || 0), 0), 90) / 100;
  const discount = requestedCoupon && requestedCoupon === activeCoupon ? Math.round(subtotal * discountRate) : 0;
  const shipping = subtotal === 0 || subtotal >= Number(settings.shippingThreshold || 0)
    ? 0
    : Number(settings.shippingFee || 0);
  const total = Math.max(subtotal - discount + shipping, 0);

  return {
    coupon: discount ? requestedCoupon : "",
    lines,
    totals: {
      subtotal,
      discount,
      shipping,
      total,
    },
  };
}

function buildIyzicoCheckoutRequest(request, order) {
  const buyerName = splitName(order.customer.name);
  const discountedLines = allocateDiscount(order.lines, order.totals.discount);
  const discountedSubtotal = Math.max(order.totals.subtotal - order.totals.discount, 0);

  return {
    locale: "tr",
    conversationId: order.id,
    price: money(discountedSubtotal),
    paidPrice: money(order.totals.total),
    currency: "TRY",
    basketId: order.id,
    paymentGroup: "PRODUCT",
    callbackUrl: `${PUBLIC_BASE_URL}/api/payments/iyzico/callback`,
    enabledInstallments: [1, 2, 3, 6, 9],
    buyer: {
      id: crypto.createHash("sha256").update(order.customer.email).digest("hex").slice(0, 24),
      name: buyerName.name,
      surname: buyerName.surname,
      gsmNumber: normalizePhone(order.customer.phone),
      email: order.customer.email,
      identityNumber: order.customer.identityNumber || process.env.DEFAULT_IDENTITY_NUMBER || "11111111111",
      registrationAddress: order.customer.address,
      ip: request.socket.remoteAddress || "127.0.0.1",
      city: order.customer.city,
      country: "Turkey",
      zipCode: order.customer.zipCode,
    },
    shippingAddress: {
      contactName: order.customer.name,
      city: order.customer.city,
      country: "Turkey",
      address: order.customer.address,
      zipCode: order.customer.zipCode,
    },
    billingAddress: {
      contactName: order.customer.name,
      city: order.customer.city,
      country: "Turkey",
      address: order.customer.address,
      zipCode: order.customer.zipCode,
    },
    basketItems: discountedLines.map((line) => ({
      id: String(line.productId),
      name: line.name,
      category1: line.category,
      itemType: "PHYSICAL",
      price: money(line.discountedTotal),
    })),
  };
}

function allocateDiscount(lines, discount) {
  if (!discount) return lines.map((line) => ({ ...line, discountedTotal: line.lineTotal }));

  const subtotalCents = lines.reduce((sum, line) => sum + Math.round(line.lineTotal * 100), 0);
  const payableCents = subtotalCents - Math.round(discount * 100);
  let remainingCents = payableCents;

  return lines.map((line, index) => {
    const lineCents = Math.round(line.lineTotal * 100);
    const discountedCents = index === lines.length - 1
      ? remainingCents
      : Math.max(1, Math.round((lineCents * payableCents) / subtotalCents));
    remainingCents -= discountedCents;
    return { ...line, discountedTotal: discountedCents / 100 };
  });
}

async function iyzicoPost(endpointPath, payload) {
  const body = JSON.stringify(payload);
  const randomKey = `${Date.now()}${crypto.randomBytes(8).toString("hex")}`;
  const signature = crypto
    .createHmac("sha256", process.env.IYZICO_SECRET_KEY)
    .update(randomKey + endpointPath + body)
    .digest("hex");
  const authorization = Buffer.from(
    `apiKey:${process.env.IYZICO_API_KEY}&randomKey:${randomKey}&signature:${signature}`,
  ).toString("base64");

  const result = await fetch(`${IYZICO_BASE_URL}${endpointPath}`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      Authorization: `IYZWSv2 ${authorization}`,
      "Content-Type": "application/json",
      "x-iyzi-rnd": randomKey,
    },
    body,
  });

  const text = await result.text();
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    json = { status: "failure", errorMessage: text || "iyzico yanıtı okunamadı." };
  }

  if (!result.ok) {
    throw httpError(result.status, json.errorMessage || "iyzico bağlantısı başarısız oldu.");
  }

  return json;
}

function assertIyzicoReady() {
  if (!process.env.IYZICO_API_KEY || !process.env.IYZICO_SECRET_KEY) {
    throw httpError(503, "iyzico API anahtarı ve gizli anahtarı .env dosyasına girilmeli.");
  }

  if (!PUBLIC_BASE_URL.startsWith("https://")) {
    throw httpError(503, "iyzico callback için PUBLIC_BASE_URL geçerli SSL sertifikalı https adresi olmalı.");
  }
}

function normalizeCustomer(customer = {}) {
  const normalized = {
    name: String(customer.name || "").trim(),
    email: String(customer.email || "").trim().toLowerCase(),
    phone: String(customer.phone || "").trim(),
    address: String(customer.address || "").trim(),
    city: String(customer.city || "İstanbul").trim(),
    zipCode: String(customer.zipCode || "34000").trim(),
    identityNumber: String(customer.identityNumber || "").trim(),
  };

  if (!normalized.name) throw httpError(400, "Ad soyad zorunlu.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized.email)) throw httpError(400, "Geçerli e-posta zorunlu.");
  if (!normalized.phone) throw httpError(400, "Telefon zorunlu.");
  if (!normalized.address) throw httpError(400, "Adres zorunlu.");

  return normalized;
}

function normalizePaymentMethod(value) {
  const method = String(value || "").toLowerCase();
  if (method === "credit_card" || method === "kredi kartı") return "credit_card";
  if (method === "cash_on_delivery" || method === "kapıda ödeme") return "cash_on_delivery";
  return "bank_transfer";
}

function normalizePhone(value) {
  const phone = String(value || "").replace(/[^\d+]/g, "");
  if (phone.startsWith("+")) return phone;
  if (phone.startsWith("0")) return `+9${phone}`;
  return phone ? `+90${phone}` : "+905555555555";
}

function splitName(value) {
  const parts = String(value || "Müşteri").trim().split(/\s+/);
  return {
    name: parts[0] || "Müşteri",
    surname: parts.slice(1).join(" ") || "Müşteri",
  };
}

function publicOrder(order) {
  return {
    id: order.id,
    createdAt: order.createdAt,
    customer: {
      name: order.customer.name,
      email: order.customer.email,
    },
    status: order.status,
    paymentStatus: order.paymentStatus,
    paymentMethod: order.paymentMethod,
    total: order.totals.total,
    totals: order.totals,
    items: order.lines.map((line) => `${line.name} x${line.qty}`).join(", "),
  };
}

function findOrder(id) {
  return readOrders().find((order) => order.id === id);
}

function updateOrder(id, updater) {
  const orders = readOrders();
  const index = orders.findIndex((order) => order.id === id);
  if (index === -1) throw httpError(404, "Sipariş bulunamadı.");

  const nextOrder = {
    ...updater(orders[index]),
    updatedAt: new Date().toISOString(),
  };
  orders[index] = nextOrder;
  writeJson(ORDERS_FILE, orders);
  return nextOrder;
}

function createOrderId() {
  return `NM-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString("hex").toUpperCase()}`;
}

function money(value) {
  return (Math.round(Number(value) * 100) / 100).toFixed(2);
}

async function parseBody(request) {
  const chunks = [];
  let total = 0;

  for await (const chunk of request) {
    total += chunk.length;
    if (total > BODY_LIMIT) throw httpError(413, "Gönderilen veri çok büyük.");
    chunks.push(chunk);
  }

  const raw = Buffer.concat(chunks).toString("utf8");
  if (!raw) return {};

  const contentType = request.headers["content-type"] || "";
  if (contentType.includes("application/json")) return JSON.parse(raw);
  if (contentType.includes("application/x-www-form-urlencoded")) {
    return Object.fromEntries(new URLSearchParams(raw));
  }

  return { raw };
}

function serveStatic(pathname, response) {
  const normalizedPath = pathname === "/" ? "/index.html" : decodeURIComponent(pathname);
  const filePath = path.normalize(path.join(ROOT_DIR, normalizedPath));

  if (!filePath.startsWith(ROOT_DIR)) {
    sendJson(response, 403, { ok: false, message: "Bu dosyaya erişim yok." });
    return;
  }

  fs.readFile(filePath, (error, data) => {
    if (error) {
      sendJson(response, 404, { ok: false, message: "Sayfa bulunamadı." });
      return;
    }

    response.writeHead(200, {
      "Cache-Control": "no-store",
      "Content-Type": mimeTypes[path.extname(filePath)] || "application/octet-stream",
    });
    response.end(data);
  });
}

function readProducts() {
  return readJson(PRODUCTS_FILE, []);
}

function readSettings() {
  return readJson(SETTINGS_FILE, {});
}

function readOrders() {
  return readJson(ORDERS_FILE, []);
}

function readJson(filePath, fallback) {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch {
    return fallback;
  }
}

function writeJson(filePath, value) {
  fs.writeFileSync(`${filePath}.tmp`, JSON.stringify(value, null, 2));
  fs.renameSync(`${filePath}.tmp`, filePath);
}

function ensureDataFiles() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(ORDERS_FILE)) writeJson(ORDERS_FILE, []);
  if (!fs.existsSync(SETTINGS_FILE)) {
    writeJson(SETTINGS_FILE, {
      shippingThreshold: 1500,
      shippingFee: 89,
      couponCode: "HOSGELDIN10",
      couponDiscount: 10,
    });
  }
}

function loadEnv(envPath) {
  if (!fs.existsSync(envPath)) return;

  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  lines.forEach((line) => {
    const clean = line.trim();
    if (!clean || clean.startsWith("#")) return;
    const index = clean.indexOf("=");
    if (index === -1) return;
    const key = clean.slice(0, index).trim();
    const value = clean.slice(index + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) process.env[key] = value;
  });
}

function redirect(response, location) {
  response.writeHead(303, { Location: location });
  response.end();
}

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Cache-Control": "no-store",
    "Content-Type": "application/json; charset=utf-8",
  });
  response.end(JSON.stringify(payload));
}

function httpError(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}
