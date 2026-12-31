// بيانات المنتجات (يمكنك تعديلها أو زيادتها لاحقاً)
const products = [
  {
    id: 1,
    name: "سماعة بلوتوث لاسلكية",
    price: 450,
    image: "https://via.placeholder.com/300x200/2563eb/ffffff?text=Headphones"
  },
  {
    id: 2,
    name: "ساعة ذكية رياضية",
    price: 850,
    image: "https://via.placeholder.com/300x200/10b981/ffffff?text=Smart+Watch"
  },
  {
    id: 3,
    name: "باور بانك 20000 مللي أمبير",
    price: 600,
    image: "https://via.placeholder.com/300x200/0f172a/ffffff?text=Power+Bank"
  },
  {
    id: 4,
    name: "شاحن سريع Type-C",
    price: 250,
    image: "https://via.placeholder.com/300x200/3b82f6/ffffff?text=Fast+Charger"
  }
];

let cart = [];

// عرض المنتجات في الصفحة
function renderProducts(list) {
  const grid = document.getElementById("productsGrid");
  grid.innerHTML = "";

  list.forEach((product) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <div class="price">${product.price} ج.م</div>
      <button class="add-btn" onclick="addToCart(${product.id})">إضافة إلى السلة</button>
    `;
    grid.appendChild(card);
  });
}

// إضافة منتج للسلة
function addToCart(id) {
  const product = products.find((p) => p.id === id);
  const existing = cart.find((item) => item.id === id);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
}

// حذف منتج من السلة
function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  updateCartUI();
}

// تحديث واجهة السلة والإجمالي
function updateCartUI() {
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");

  cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);

  if (cart.length === 0) {
    cartItems.innerHTML = `<p class="empty-msg">السلة فارغة حالياً</p>`;
    cartTotal.textContent = "0";
    return;
  }

  let total = 0;
  cartItems.innerHTML = "";

  cart.forEach((item) => {
    total += item.price * item.qty;
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <div>
        <strong>${item.name}</strong><br>
        <small>${item.qty} × ${item.price} ج.م</small>
      </div>
      <button class="remove-btn" onclick="removeFromCart(${item.id})">حذف</button>
    `;
    cartItems.appendChild(div);
  });

  cartTotal.textContent = total;
}

// فتح وإغلاق السلة
function toggleCart() {
  document.getElementById("cartSidebar").classList.toggle("open");
}

// إتمام الطلب
function checkout() {
  if (cart.length === 0) {
    alert("السلة فارغة! أضف منتجات أولاً.");
    return;
  }
  alert("تم استلام طلبك بنجاح! إجمالي الطلب: " + document.getElementById("cartTotal").textContent + " ج.م");
  cart = [];
  updateCartUI();
  toggleCart();
}

// البحث المباشر عن المنتجات
document.getElementById("searchInput").addEventListener("input", (e) => {
  const text = e.target.value.toLowerCase();
  const filtered = products.filter((p) => p.name.toLowerCase().includes(text));
  renderProducts(filtered);
});

// تشغيل العرض لأول مرة
renderProducts(products);