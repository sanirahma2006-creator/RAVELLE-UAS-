// ===================================
// DATA PRODUK RAVELLE STORE
// ===================================
const products = [
  {
    id: 1,
    brand: "MERCHE",
    name: "Merche Backpack",
    category: "Backpack",
    price: 238500,
    description: "Tas backpack elegan dengan desain simpel dan cocok untuk aktivitas sehari-hari.",
    colors: [
      { name: "Mocca", code: "#aa927e", image: "images/merchemocca.jpeg" },
      { name: "Black", code: "#222222", image: "images/mercheblack.jpeg" },
      { name: "Dusty Pink", code: "#d99aa8", image: "images/merchedustypink.jpeg" },
      { name: "Brown", code: "#49352f", image: "images/merchebrown.jpeg" }
    ],
    images: [
      "images/merchemocca.jpeg",
      "images/mercheblack.jpeg",
      "images/merchedustypink.jpeg",
      "images/merchebrown.jpeg"
    ]
  },
  {
    id: 2,
    brand: "VÉRITÉ",
    name: "Verite Elegant Tote Bag",
    category: "Tote Bag",
    price: 124600,
    description: "Tote bag dengan tampilan minimalis dan elegan untuk berbagai kesempatan.",
    colors: [
      { name: "Dark Brown", code: "#49352f" },
      { name: "Cream", code: "#e9d9bc" },
      { name: "Black", code: "#222222" },
      { name: "Mocca", code: "#a58b76" },
      { name: "Deep Grey", code: "#333333" }
    ],
    images: [
      "images/verite.jpeg",
      "images/verite1.jpeg"
    ]
  },
  {
    id: 3,
    brand: "RAINSMORE",
    name: "Canvas Cat Backpack",
    category: "Backpack",
    price: 124200,
    description: "Tas backpack berbahan canvas dengan detail aksen lucu dan ruang penyimpanan luas.",
    colors: [
      { name: "Cream", code: "#ddd9c9" }
    ],
    images: [
      "images/rainsmore.jpeg",
      "images/rainsmore1.jpeg"
    ]
  },
  {
    id: 4,
    brand: "ELIZABETH",
    name: "Elizabeth Casual Tote",
    category: "Tote Bag",
    price: 425000,
    description: "Tote bag dengan desain klasik dan motif elegan untuk menunjang penampilan.",
    colors: [
      { name: "Brown", code: "#79543d" }
    ],
    images: [
      "images/elizabeth.jpeg",
      "images/elizabeth1.jpeg"
    ]
  },
  {
    id: 5,
    brand: "MOSSDOOM",
    name: "Mossdoom shoulder bag",
    category: "Shoulder bag",
    price: 165000,
    description: "Shoulder bag stylish dengan desain manis dan pilihan warna menarik.",
    colors: [
      { name: "Grey", code: "#808080" },
      { name: "Black", code: "#222222" },
      { name: "Coffee", code: "#8B4513" }
    ],
    images: [
      "images/mossdoom.jpeg",
      "images/mossdoom1.jpeg"
    ]
  },
  {
    id: 6,
    brand: "LAVIN JÉ",
    name: "Lavin Je Mini Bag",
    category: "Handbag",
    price: 209616,
    description: "Mini bag dengan tampilan modern, praktis, dan cocok untuk bepergian.",
    colors: [
      { name: "Blue", code: "#b6c8e0" },
      { name: "Cream", code: "#eee9df" },
      { name: "Black", code: "#222222" }
    ],
    images: [
      "images/lavina je.jpeg",
      "images/lavina je1.jpeg"
    ]
  },
  {
    id: 7,
    brand: "GLOSSIA",
    name: "Glossia Classic Bag",
    category: "Handbag",
    price: 183200,
    description: "Tas handbag klasik dengan desain feminin dan pilihan warna yang cantik.",
    colors: [
      { name: "Brown Dark", code: "#54372f" },
      { name: "Black", code: "#222222" },
      { name: "Cream", code: "#FFFDD0" },
      { name: "Grey", code: "#c6c6c6" }
    ],
    images: [
      "images/glossia.jpeg",
      "images/glossia1.jpeg"
    ]
  },
  {
    id: 8,
    brand: "JIMS HONEY",
    name: "Jims Honey Sling Bag",
    category: "Sling Bag",
    price: 125299,
    description: "Sling bag dengan desain simpel dan nyaman untuk digunakan sehari-hari.",
    colors: [
      { name: "Black", code: "#222222" },
      { name: "Dark Brown", code: "#49352f" },
      { name: "Cream", code: "#e9d9bc" },
      { name: "Grey", code: "#808080" }
    ],
    images: [
      "images/jims homey.jpeg",
      "images/jimshomey1.jpeg"
    ]
  }
];

// ===================================
// STATE APLIKASI
// ===================================
let selectedProduct = null;
let selectedColor = "";
let selectedQuantity = 1;
let currentSlide = 0;

let cart = [];
let checkoutDraftItems = [];
let orders = JSON.parse(localStorage.getItem("ravelle_orders") || "[]");

function formatRupiah(number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0
  }).format(number);
}

function saveOrders() {
  localStorage.setItem("ravelle_orders", JSON.stringify(orders));
}

// ===================================
// NAVIGASI HALAMAN TERPISAH
// ===================================
function showPage(pageName) {
  $(".page-view").removeClass("active-page");
  $(`#page-${pageName}`).addClass("active-page");

  $(".nav-link").removeClass("active");
  $(`.nav-link[data-page="${pageName}"]`).addClass("active");

  if (pageName === "order") {
    renderCheckoutSummary();
  } else if (pageName === "transaction") {
    renderOrders();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ===================================
// KATALOG PRODUK
// ===================================
function displayProducts(category = "all") {
  const filteredProducts = category === "all"
    ? products
    : products.filter(p => p.category === category);

  const html = filteredProducts.map(product => `
    <div class="product-card">
      <div class="product-image" onclick="openProduct(${product.id})">
        <img src="${product.images[0]}" alt="${product.name}">
        <span class="view-label">View Detail</span>
      </div>
      <div class="product-info">
        <p class="brand">${product.brand}</p>
        <h3>${product.name}</h3>
        <p class="price">${formatRupiah(product.price)}</p>
        <button type="button" class="detail-button" onclick="openProduct(${product.id})">
          Lihat Produk
        </button>
      </div>
    </div>
  `).join("");

  $("#product-list").html(html);
}

// ===================================
// DETAIL PRODUK, WARNA, SLIDER & JUMLAH
// ===================================
function openProduct(id) {
  selectedProduct = products.find(p => p.id === id);
  if (!selectedProduct) return;

  selectedQuantity = 1;
  currentSlide = 0;
  selectedColor = selectedProduct.colors[0].name;

  $("#detail-brand").text(selectedProduct.brand);
  $("#detail-name").text(selectedProduct.name);
  $("#detail-price").text(formatRupiah(selectedProduct.price));
  $("#detail-description").text(selectedProduct.description);
  $("#quantity").text(selectedQuantity);
  $("#selected-color").text("Warna: " + selectedColor);

  displayColors();
  displayGallery();
  $("#product-modal").fadeIn(200);
}

function displayColors() {
  const html = selectedProduct.colors.map((color, index) => `
    <button type="button"
      class="color-option ${index === 0 ? "selected" : ""}"
      style="background:${color.code}"
      title="${color.name}"
      onclick="selectColor('${color.name}', this)">
    </button>
  `).join("");

  $("#color-list").html(html);
}

function selectColor(color, element) {
  selectedColor = color;
  $(".color-option").removeClass("selected");
  $(element).addClass("selected");
  $("#selected-color").text("Warna: " + color);
}

function displayGallery() {
  const images = selectedProduct.images;
  $("#detail-image").attr("src", images[currentSlide]);
  $("#slide-counter").text(`Foto ${currentSlide + 1} dari ${images.length}`);

  const thumbnails = images.map((image, index) => `
    <img src="${image}"
      class="${index === currentSlide ? "active-thumb" : ""}"
      onclick="goToSlide(${index})"
      alt="Foto ${index + 1}">
  `).join("");

  $("#thumbnail-list").html(thumbnails);
}

function changeSlide(direction) {
  const total = selectedProduct.images.length;
  currentSlide = (currentSlide + direction + total) % total;
  displayGallery();
}

function goToSlide(index) {
  currentSlide = index;
  displayGallery();
}

function changeQuantity(number) {
  selectedQuantity = Math.max(1, selectedQuantity + number);
  $("#quantity").text(selectedQuantity);
}

function closeModal() {
  $("#product-modal").fadeOut(200);
}

// ===================================
// KERANJANG BELANJA
// ===================================
function addToCart() {
  if (!selectedProduct) return;

  const existingItem = cart.find(item =>
    item.id === selectedProduct.id &&
    item.color === selectedColor
  );

  if (existingItem) {
    existingItem.quantity += selectedQuantity;
  } else {
    cart.push({
      id: selectedProduct.id,
      name: selectedProduct.name,
      brand: selectedProduct.brand,
      price: selectedProduct.price,
      color: selectedColor,
      quantity: selectedQuantity,
      image: selectedProduct.images[0]
    });
  }

  updateCart();
  $("#product-modal").fadeOut(200);
  alert("Produk berhasil ditambahkan ke keranjang!");
}

function updateCart() {
  let totalItems = 0;
  let totalPrice = 0;

  cart.forEach(item => {
    totalItems += item.quantity;
    totalPrice += item.price * item.quantity;
  });

  const html = cart.length === 0
    ? "<p>Keranjang masih kosong.</p>"
    : cart.map((item, index) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>Warna: ${item.color}</p>
          <p>Jumlah: ${item.quantity}</p>
          <p>${formatRupiah(item.price * item.quantity)}</p>
          <button type="button" onclick="removeCart(${index})">Hapus</button>
        </div>
      </div>
    `).join("");

  $("#cart-count").text(totalItems);
  $("#cart-items").html(html);
  $("#cart-total").text(formatRupiah(totalPrice));
}

function removeCart(index) {
  cart.splice(index, 1);
  updateCart();
}

function showCart() {
  updateCart();
  $("#cart-modal").fadeIn(200);
}

function closeCart() {
  $("#cart-modal").fadeOut(200);
}

// ===================================
// PEMESANAN & BELI SEKARANG
// ===================================
function renderCheckoutSummary() {
  const container = document.getElementById("checkout-summary");
  if (!container) return;

  if (!checkoutDraftItems.length) {
    container.innerHTML = `<p class="empty-note">Belum ada item yang dipilih untuk dipesan. Silakan pilih produk di menu Produk atau buka Keranjang.</p>`;
    return;
  }

  const total = checkoutDraftItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const itemsHtml = checkoutDraftItems.map(item => `
    <div class="summary-item">
      <span>${item.name} (${item.color}) x${item.qty}</span>
      <span>${formatRupiah(item.price * item.qty)}</span>
    </div>
  `).join("");

  container.innerHTML = `
    ${itemsHtml}
    <div class="summary-total">
      <span>Total Pembayaran</span>
      <span>${formatRupiah(total)}</span>
    </div>
  `;
}

function checkout() {
  if (cart.length === 0) {
    alert("Keranjang belanja masih kosong!");
    return;
  }

  checkoutDraftItems = cart.map(item => ({
    id: item.id,
    name: item.name,
    price: Number(item.price),
    image: item.image,
    color: item.color,
    qty: Number(item.quantity),
    fromCart: true
  }));

  closeCart();
  showPage("order");
}

function buyNowFromDetail(product, color, quantity) {
  if (!product) return;

  checkoutDraftItems = [{
    id: product.id,
    name: product.name,
    price: Number(product.price),
    image: product.images ? product.images[0] : product.image,
    color: color,
    qty: Number(quantity),
    fromCart: false
  }];

  closeModal();
  showPage("order");
}

function getPaymentInstruction(method) {
  if (method === "Transfer Bank") {
    return "Silakan transfer ke BCA 1234567890 a.n. RAVELLE STORE sebelum 1x24 jam.";
  }
  if (method === "E-Wallet") {
    return "Silakan bayar ke GoPay / DANA / OVO 0812-3456-7890 a.n. RAVELLE STORE.";
  }
  return "Siapkan uang tunai sesuai total pembayaran saat kurir tiba di alamatmu.";
}

function closeSuccess() {
  $("#success-modal").fadeOut(200);
}

function closeSuccessAndGo(pageName) {
  closeSuccess();
  showPage(pageName);
}

// ===================================
// RIWAYAT TRANSAKSI & SELESAIKAN PESANAN
// ===================================
function completeOrder(orderId) {
  const target = orders.find(o => o.id === orderId);
  if (!target) return;

  target.status = "Transaksi Selesai";
  saveOrders();
  renderOrders();
}

function renderOrders() {
  const container = document.getElementById("ordersList");
  if (!container) return;

  if (!orders.length) {
    container.innerHTML = `
      <div class="empty-orders">
        <h3>Belum Ada Transaksi</h3>
        <p>Pesanan kamu akan muncul di sini setelah checkout.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = orders.map(order => {
    const isCompleted = order.status === "Transaksi Selesai";
    return `
      <div class="order-card">
        <div class="order-header">
          <div>
            <p class="order-id">${order.id}</p>
            <small>${order.date}</small>
          </div>
          <span class="order-status ${isCompleted ? "completed" : ""}">
            ${order.status}
          </span>
        </div>
        <div class="order-customer">
          <p><b>Nama:</b> ${order.customer}</p>
          <p><b>No. HP:</b> ${order.phone}</p>
          <p><b>Alamat:</b> ${order.address}</p>
          <p><b>Pembayaran:</b> ${order.payment}</p>
        </div>
        ${order.items.map(item => `
          <div class="order-product">
            <img src="${item.image}" alt="${item.name}">
            <div class="order-product-info">
              <b>${item.name}</b>
              <p>Warna: ${item.color}</p>
              <p>Jumlah: ${item.qty}</p>
              <p>${formatRupiah(item.price * item.qty)}</p>
            </div>
          </div>
        `).join("")}
        <div class="order-footer">
          <div>
            ${!isCompleted
              ? `<button type="button" class="complete-order-btn" onclick="completeOrder('${order.id}')">Pesanan Diterima / Selesai</button>`
              : `<small style="color:#2e7d32;font-weight:600;">✓ Transaksi telah selesai</small>`
            }
          </div>
          <div class="order-total">
            Total Pembayaran: ${formatRupiah(order.total)}
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// ===================================
// INISIALISASI EVENT
// ===================================
$(document).ready(function () {
  displayProducts();
  updateCart();
  renderCheckoutSummary();
  renderOrders();

  $(".nav-link").click(function (e) {
    e.preventDefault();
    const targetPage = $(this).data("page");
    showPage(targetPage);
  });

  $(".category-btn").click(function () {
    $(".category-btn").removeClass("active");
    $(this).addClass("active");
    displayProducts($(this).data("category"));
  });

  $("#detailAddCart").click(function () {
    addToCart();
  });

  $("#detailBuyNow").click(function () {
    buyNowFromDetail(selectedProduct, selectedColor, selectedQuantity);
  });

  $("#order-form").submit(function (event) {
    event.preventDefault();

    if (!checkoutDraftItems.length) {
      alert("Belum ada item yang dipilih untuk dipesan!");
      showPage("products");
      return;
    }

    const name = $("#customer-name").val().trim();
    const phone = $("#customer-phone").val().trim();
    const address = $("#customer-address").val().trim();
    const payment = $("#paymentMethod").val();
    const total = checkoutDraftItems.reduce((sum, item) => sum + item.price * item.qty, 0);

    const orderId = "BG-" + Date.now().toString().slice(-8);
    const initialStatus = payment === "COD" ? "Sedang Diproses (COD)" : "Menunggu Pembayaran";

    const order = {
      id: orderId,
      date: new Date().toLocaleString("id-ID"),
      customer: name,
      phone: phone,
      address: address,
      payment: payment,
      total: total,
      items: checkoutDraftItems.map(({ fromCart, ...rest }) => rest),
      status: initialStatus
    };

    orders.unshift(order);
    saveOrders();
    renderOrders();

    if (checkoutDraftItems.some(item => item.fromCart)) {
      cart = [];
      updateCart();
    }

    checkoutDraftItems = [];
    renderCheckoutSummary();
    this.reset();

    $("#invoice-details").html(`
      <p><b>No. Invoice:</b> ${order.id}</p>
      <p><b>Tanggal:</b> ${order.date}</p>
      <p><b>Penerima:</b> ${order.customer} (${order.phone})</p>
      <p><b>Metode Bayar:</b> ${order.payment}</p>
      <p><b>Total Tagihan:</b> ${formatRupiah(order.total)}</p>
      <div class="payment-instruction">
        ${getPaymentInstruction(order.payment)}
      </div>
    `);
    $("#success-modal").fadeIn(200);
  });
});