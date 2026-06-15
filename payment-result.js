const params = new URLSearchParams(window.location.search);
const orderId = params.get("orderId");
const isMockPayment = params.get("mock") === "1";

const currency = new Intl.NumberFormat("tr-TR", {
  maximumFractionDigits: 0,
});

const elements = {
  eyebrow: document.querySelector("#resultEyebrow"),
  title: document.querySelector("#resultTitle"),
  message: document.querySelector("#resultMessage"),
  summary: document.querySelector("#resultSummary"),
};

function formatPrice(value) {
  return `${currency.format(value)} TL`;
}

function setResult({ eyebrow, title, message, summary = "" }) {
  elements.eyebrow.textContent = eyebrow;
  elements.title.textContent = title;
  elements.message.textContent = message;
  elements.summary.innerHTML = summary;
}

async function approveMockPayment() {
  const response = await fetch("/api/payments/mock/approve", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ orderId }),
  });

  if (!response.ok) {
    const result = await response.json().catch(() => ({}));
    throw new Error(result.message || "Test ödeme onaylanamadı.");
  }
}

async function fetchOrder() {
  const response = await fetch(`/api/orders/${encodeURIComponent(orderId)}`);
  const result = await response.json().catch(() => ({}));

  if (!response.ok || !result.ok) {
    throw new Error(result.message || "Sipariş bilgisi alınamadı.");
  }

  return result.order;
}

function renderOrder(order) {
  const paid = order.paymentStatus === "paid";
  if (paid) localStorage.removeItem("novamart-cart");

  setResult({
    eyebrow: paid ? "Ödeme başarılı" : "Sipariş durumu",
    title: paid ? "Siparişin alındı." : order.status,
    message: paid
      ? "Ödeme onaylandı. Sipariş hazırlık sürecine geçti."
      : "Ödeme henüz tamamlanmadı veya incelemede. Gerekirse destek ekibi seninle iletişime geçer.",
    summary: `
      <div><span>Sipariş no</span><strong>${order.id}</strong></div>
      <div><span>Durum</span><strong>${order.status}</strong></div>
      <div><span>Ürünler</span><strong>${order.items}</strong></div>
      <div><span>Toplam</span><strong>${formatPrice(order.total)}</strong></div>
    `,
  });
}

async function init() {
  if (!orderId) {
    setResult({
      eyebrow: "Eksik bilgi",
      title: "Sipariş numarası bulunamadı.",
      message: "Mağazaya dönüp sipariş adımını tekrar başlatabilirsin.",
    });
    return;
  }

  if (window.location.protocol === "file:") {
    setResult({
      eyebrow: "Sunucu gerekli",
      title: "Ödeme sonucu dosya olarak açılamaz.",
      message: "Gerçek sipariş takibi için siteyi sunucu üzerinden çalıştırmalısın.",
    });
    return;
  }

  try {
    if (isMockPayment) await approveMockPayment();
    const order = await fetchOrder();
    renderOrder(order);
  } catch (error) {
    setResult({
      eyebrow: "Kontrol edilemedi",
      title: "Sipariş durumunu şu an gösteremiyoruz.",
      message: error.message || "Lütfen birazdan tekrar dene.",
    });
  }
}

init();
