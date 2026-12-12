const items = [
  {
    id: 1,
    name: "夏日花朵醋酸抓夾",
    price: 260,
    lines: ["醋酸材質，不易斷裂", "獨特配色，溫柔明媚", "*多髮量適用"],
    img: "images/item1.png"
  },
  {
    id: 2,
    name: "蛋糕髮圈四入組",
    price: 220,
    lines: ["精選布料，不易破損", "四種花色，一次滿足", "*多髮量適用"],
    img: "images/item2.png"
  },
  {
    id: 3,
    name: "珍珠絨毛收納包",
    price: 350,
    lines: ["獨特設計，柔軟厚實", "珍珠裝飾，復古可愛", "*尺寸：12CM*15CM"],
    img: "images/item3.png"
  },
  {
    id: 4,
    name: "萬用方巾-藍海",
    price: 390,
    lines: ["精選材質，厚薄剛好", "透氣舒適，日常時尚", "*可做頭巾、平口上衣、桌巾等等"],
    img: "images/item4.png"
  },
  {
    id: 5,
    name: "蝴蝶結一字夾兩入組",
    price: 190,
    lines: ["925銀，耐用不過敏", "簡約設計，多點巧思", "*一組兩入，有左右之分"],
    img: "images/item5.png"
  },
  {
    id: 6,
    name: "飛天豬豬羊毛氈吊飾",
    price: 290,
    lines: ["期間限定羊毛氈吊飾", "售完不補", "*羊毛氈易有小毛線，完美主義者勿購買"],
    img: "images/item6.png"
  }
];

// 新增：驚喜包資料（id 從 101 開始，避免與一般商品重複）
const surpriseBags = [
  {
    id: 101,
    badge: "這個冬天缺點配件",
    name: "日常冬季驚喜包（2+1入）",
    originalPrice: 500,
    price: 380,
    lines: [
      "隨機 2 款新品髮飾 + 1款冬季限定配件",
      "買就送CHU選物訂製賀卡",
      "內容物價值$500以上",
      "*款式隨機出貨，恕不挑款"
    ],
    img: "images/bag3.jpg" // 可換成你的驚喜包專屬圖片
  },
  {
    id: 102,
    badge: "超值豪華組",
    name: "心冬滿載驚喜包（3+2入）",
    originalPrice: 999,
    price: 799,
    lines: [
      "新商品不重複4款 + 1款未上架圍巾 + 1款冬季限定配件",
      "買就送CHU選物訂製賀卡",
      "內容物價值$1000以上",
      "*附贈訂製專屬禮物袋，送禮首選"
    ],
    img: "images/bag1.jpeg" // 可換成你的驚喜包專屬圖片
  }
];

let cart = [];

function sendGA(name, params = {}) {
  if (typeof gtag === "function") gtag("event", name, params);
}

// 渲染 6 張粉色商品卡片
document.getElementById("product-list").innerHTML = items.map(item => `
  <div class="col-12 col-md-4">
    <div class="card product-card p-3 h-100 shadow-sm">
      <img src="${item.img}" class="product-img w-100 mb-3" alt="${item.name}">
      <div class="d-flex justify-content-between align-items-baseline mb-2">
        <h5 class="fw-bold mb-0">${item.name}</h5>
        <span class="fw-bold">NT$ ${item.price}</span>
      </div>
      <p class="small mb-3 flex-grow-1">${item.lines.join("<br>")}</p>
      <div class="text-center">
        <button class="btn btn-cta rounded-pill px-4" onclick="addCart(${item.id})">加入購物車</button>
      </div>
    </div>
  </div>
`).join("");

// 新增：渲染驚喜包卡片（顯示原價刪除線 + 組合優惠價）
document.getElementById("surprise-list").innerHTML = surpriseBags.map(bag => `
  <div class="col-12 col-md-6">
    <div class="card product-card p-3 p-md-4 h-100 shadow-sm">
      <div class="row g-3 align-items-center h-100">
        <div class="col-sm-5">
          <img src="${bag.img}" class="product-img w-100 rounded-3" alt="${bag.name}">
        </div>
        <div class="col-sm-7 d-flex flex-column h-100">
          <div>
            <span class="badge rounded-pill bg-pink-soft text-dark mb-2">${bag.badge}</span>
            <h5 class="fw-bold mb-2">${bag.name}</h5>
            <p class="small mb-3">${bag.lines.join("<br>")}</p>
          </div>
          <div class="mt-auto pt-2 border-top d-flex justify-content-between align-items-center">
            <div>
              <small class="text-muted text-decoration-line-through d-block">原價 NT$ ${bag.originalPrice}</small>
              <span class="fw-bold text-danger fs-5">組合價 NT$ ${bag.price}</span>
            </div>
            <button class="btn btn-cta rounded-pill px-3" onclick="addCart(${bag.id})">加入購物車</button>
          </div>
        </div>
      </div>
    </div>
  </div>
`).join("");

// 修改：讓 addCart 同時支援「一般商品」與「驚喜包」
function addCart(id) {
  const allProducts = [...items, ...surpriseBags];
  const item = allProducts.find(i => i.id === id);
  if (!item) return;

  cart.push(item);
  updateCartUI();
  sendGA("add_to_cart", { item_name: item.name, value: item.price });
}

function updateCartUI() {
  document.getElementById("cart-count").textContent = cart.length;
  const total = cart.reduce((sum, i) => sum + i.price, 0);
  document.getElementById("cart-total").textContent = total;

  if (cart.length === 0) {
    document.getElementById("cart-items").innerHTML = "目前還沒有加入商品喔！";
    return;
  }

  document.getElementById("cart-items").innerHTML = cart.map((item, idx) => `
    <div class="d-flex justify-content-between align-items-center border-bottom py-2">
      <span>${item.name}（NT$ ${item.price}）</span>
      <button class="btn btn-sm btn-outline-danger rounded-pill" onclick="removeCart(${idx})">移除</button>
    </div>
  `).join("");
}

function removeCart(idx) {
  cart.splice(idx, 1);
  updateCartUI();
}

function checkoutDemo() {
  if (cart.length === 0) return alert("購物車是空的喔！");
  sendGA("checkout_click", { items: cart.length });
  alert("已送出模擬訂單！");
  cart = [];
  updateCartUI();
}