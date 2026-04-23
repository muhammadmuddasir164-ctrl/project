// ── PRODUCT DATA ──
const products = [
  { id:1, cat:'trouser', name:'Wide Leg Linen Trouser', desc:'Breathable linen blend, relaxed silhouette.', price:52, orig:68, image:'WhatsApp Image 2026-04-23 at 4.50.53 PM.jpeg', badge:'Bestseller' },

  { id:2, cat:'trouser', name:'Tapered Cargo Trouser', desc:'Six-pocket utility trouser in stretch twill.', price:64, orig:null, image:'WhatsApp Image 2026-04-23 at 4.50.54 PM.jpeg', badge:null },

  { id:3, cat:'trouser', name:'High-Rise Straight Trouser', desc:'Classic straight cut in premium fabric.', price:58, orig:75, image:'WhatsApp Image 2026-04-23 at 4.50.55 PM.jpeg', badge:'Sale' },

  { id:4, cat:'tshirt', name:'Oversized Cotton Tee', desc:'100% organic cotton.', price:28, orig:null, image:'WhatsApp Image 2026-04-23 at 4.50.56 PM.jpeg', badge:'New' },

  { id:5, cat:'tshirt', name:'Ribbed T-Shirt', desc:'Slim ribbed knit.', price:24, orig:null, image:'WhatsApp Image 2026-04-23 at 4.50.57 PM.jpeg', badge:null },

  { id:6, cat:'shirt', name:'Oxford Shirt', desc:'Premium cotton.', price:46, orig:null, image:'WhatsApp Image 2026-04-23 at 4.50.58 PM.jpeg', badge:null },

  { id:7, cat:'hijab', name:'Sports Hijab', desc:'Lightweight breathable.', price:34, orig:null, image:'WhatsApp Image 2026-04-23 at 4.50.59 PM.jpeg', badge:'New' },
];


// ── BUILD PRODUCT CARDS ──
const grid = document.getElementById('productsGrid');

products.forEach(p => {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.dataset.cat = p.cat;
  card.dataset.id = p.id;

  card.innerHTML = `
    <div class="card-img">
      <img src="${p.image}" alt="${p.name}">
      ${p.badge ? `<div class="card-badge">${p.badge}</div>` : ''}
      <button class="card-wishlist" data-id="${p.id}">♡</button>
    </div>

    <div class="card-body">
      <div class="card-name">${p.name}</div>
      <div class="card-desc">${p.desc}</div>

      <div class="card-footer">
        <div class="card-price">
          $${p.price}
          ${p.orig ? `<span>$${p.orig}</span>` : ''}
        </div>
        <button class="add-to-cart" data-id="${p.id}">+ Add</button>
      </div>
    </div>
  `;

  grid.appendChild(card);
});


// ── CART STATE ──
let cart = [];

function updateCartUI() {
  const countEl = document.getElementById('cartCount');
  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('drawerFooter');

  if (cart.length > 0) {
    countEl.style.display = 'flex';
    countEl.textContent = cart.length;
  } else {
    countEl.style.display = 'none';
  }

  if (cart.length === 0) {
    itemsEl.innerHTML = `<p>Your cart is empty</p>`;
    footerEl.style.display = 'none';
    return;
  }

  let total = 0;

  itemsEl.innerHTML = cart.map(item => {
    total += item.price;

    return `
      <div class="cart-item">
        <img src="${item.image}" width="40">
        <div>
          <div>${item.name}</div>
          <div>$${item.price}</div>
        </div>
        <button data-id="${item.uid}" class="remove">X</button>
      </div>
    `;
  }).join('');

  document.getElementById('cartTotal').textContent = `$${total}`;
  footerEl.style.display = 'block';
}


// ── ADD TO CART ──
grid.addEventListener('click', e => {

  const addBtn = e.target.closest('.add-to-cart');
  if (addBtn) {
    const p = products.find(x => x.id == addBtn.dataset.id);

    cart.push({ ...p, uid: Date.now() });

    updateCartUI();

    addBtn.textContent = 'Added ✓';
    setTimeout(() => addBtn.textContent = '+ Add', 1000);
  }

  const wishBtn = e.target.closest('.card-wishlist');
  if (wishBtn) {
    wishBtn.classList.toggle('active');
    wishBtn.textContent = wishBtn.classList.contains('active') ? '♥' : '♡';
  }
});


// ── REMOVE FROM CART ──
document.getElementById('cartItems').addEventListener('click', e => {
  if (e.target.classList.contains('remove')) {
    cart = cart.filter(c => c.uid != e.target.dataset.id);
    updateCartUI();
  }
});


// ── INIT ──
updateCartUI();