/* =============================================
   DRIPLAB — script.js
   Cart + Search + Auth
   ============================================= */

/* ── PRODUCTS (dùng cho search) ── */
const PRODUCTS = [
  { name:'Black Tee',          cat:'Oversized Tee',  price:199000, img:'image/black.webp' },
  { name:'White Tee',          cat:'Oversized Tee',  price:199000, img:'image/white.png' },
  { name:'Cream Tee',          cat:'Oversized Tee',  price:199000, img:'image/kem.webp' },
  { name:'Brown Tee',          cat:'Oversized Tee',  price:199000, img:'image/brown.webp' },
  { name:'Charcoal Tee',       cat:'Oversized Tee',  price:199000, img:'image/yes.webp' },
  { name:'Dark Grey Tee',      cat:'Oversized Tee',  price:199000, img:'image/gray.webp' },
  { name:'Forest Green Tee',   cat:'Oversized Tee',  price:199000, img:'image/green.webp' },
  { name:'Khaki Tee',          cat:'Oversized Tee',  price:199000, img:'image/kaki.webp' },
  { name:'Hoodie Zip Grey',    cat:'Hoodie Zip Boxy',price:450000, img:'image/hoddie.webp' },
  { name:'Hoodie Zip Black',   cat:'Hoodie Zip Boxy',price:450000, img:'image/hoodie den.webp' },
  { name:'Jacket Boxy Black Denim', cat:'Jacket Boxy', price:650000, img:'image/vn-11134207-820l4-mhd2eobh613dfb.webp' },
  { name:'Jacket Boxy Khaki',  cat:'Jacket Boxy',    price:650000, img:'image/vn-11134207-820l4-mhd2eobezdam06.webp' },
  { name:'Wide Trousers Black',cat:'Quần dài',        price:350000, img:'image/dai den.webp' },
  { name:'Wide Trousers Cream',cat:'Quần dài',        price:350000, img:'image/dai kaki.webp' },
  { name:'Wide Shorts Khaki',  cat:'Quần short',      price:280000, img:'image/short kaki.webp' },
  { name:'Wide Shorts Black',  cat:'Quần short',      price:280000, img:'image/short den.webp' },
  { name:'Beanie Black',       cat:'Accessories',     price:150000, img:'image/99790234484766.jpg' },
  { name:'Cap Cream',          cat:'Accessories',     price:180000, img:'image/784b3d68bd015b20b95bd7d263dd88ce.jpg' },
  { name:'Cap Black',          cat:'Accessories',     price:180000, img:'image/352b74c1026fa17a1e27599e7b2c568e.jpg' },
  { name:'Tote Bag Black',     cat:'Accessories',     price:150000, img:'image/TotebagS_a8277c3c-97bd-4cd9-a8d5-0cc0a35434f4.webp' },
];

/* ============================================
   CART
   ============================================ */
const cart = [];

const fmt = n => n.toLocaleString('vi-VN') + 'đ';

function getCartCount() { return cart.reduce((s,i) => s + i.qty, 0); }
function getCartTotal() { return cart.reduce((s,i) => s + i.price * i.qty, 0); }

function updateCartCount() {
  const badge = document.getElementById('cartCount');
  if (!badge) return;
  const n = getCartCount();
  badge.textContent = n;
  badge.style.display = n === 0 ? 'none' : 'flex';
  badge.classList.remove('bump');
  void badge.offsetWidth;
  if (n > 0) badge.classList.add('bump');
  setTimeout(() => badge.classList.remove('bump'), 300);
}

function renderCartItems() {
  const box = document.getElementById('cartItems');
  const tot = document.getElementById('cartTotal');
  if (!box) return;
  if (cart.length === 0) {
    box.innerHTML = '<div class="cart-empty"><span>🛍️</span><p>Giỏ hàng đang trống</p></div>';
    if (tot) tot.textContent = '0đ';
    return;
  }
  box.innerHTML = cart.map((item, i) => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.img}" alt="${item.name}">
      <div class="cart-item-info">
        <div>
          <p class="cart-item-name">${item.name}</p>
          <p class="cart-item-price">${fmt(item.price)}</p>
        </div>
        <div class="cart-qty">
          <button class="qty-btn" onclick="changeQty(${i},-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${i},1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeItem(${i})">✕</button>
    </div>`).join('');
  if (tot) tot.textContent = fmt(getCartTotal());
}

function changeQty(i, d) {
  cart[i].qty += d;
  if (cart[i].qty <= 0) cart.splice(i, 1);
  renderCartItems(); updateCartCount();
}
function removeItem(i) {
  cart.splice(i, 1);
  renderCartItems(); updateCartCount();
}
function addToCart(name, price, img, btn) {
  const ex = cart.find(x => x.name === name);
  if (ex) ex.qty++; else cart.push({ name, price, img, qty: 1 });
  renderCartItems(); updateCartCount();
  if (btn) {
    const orig = btn.textContent;
    btn.textContent = '✓ Đã thêm';
    btn.classList.add('added');
    setTimeout(() => { btn.textContent = orig; btn.classList.remove('added'); }, 1500);
  }
}
function openCart() {
  document.getElementById('cartPanel')?.classList.add('active');
  document.getElementById('cartOverlay')?.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  document.getElementById('cartPanel')?.classList.remove('active');
  document.getElementById('cartOverlay')?.classList.remove('active');
  document.body.style.overflow = '';
}

/* ============================================
   SEARCH
   ============================================ */
function openSearch() {
  const overlay = document.getElementById('searchOverlay');
  if (!overlay) return;
  overlay.style.display = 'flex';
  overlay.style.opacity = '0';
  requestAnimationFrame(() => { overlay.style.transition = 'opacity .2s'; overlay.style.opacity = '1'; });
  document.body.style.overflow = 'hidden';
  setTimeout(() => document.getElementById('searchInput')?.focus(), 80);
}

function closeSearch() {
  const overlay = document.getElementById('searchOverlay');
  if (!overlay) return;
  overlay.style.opacity = '0';
  setTimeout(() => { overlay.style.display = 'none'; overlay.style.opacity = ''; }, 200);
  document.body.style.overflow = '';
  const inp = document.getElementById('searchInput');
  if (inp) inp.value = '';
  const res = document.getElementById('searchResults');
  if (res) { res.innerHTML = ''; res.style.display = 'none'; }
}
function doSearch() {
  const q = document.getElementById('searchInput')?.value.trim();
  if (!q) return;
  closeSearch();
  window.location.href = 'shop.html';
}
function searchBy(term) {
  const inp = document.getElementById('searchInput');
  if (inp) { inp.value = term; inp.dispatchEvent(new Event('input')); }
}

/* ============================================
   AUTH
   ============================================ */
let currentUser = JSON.parse(localStorage.getItem('driplabUser') || 'null');

function openAuth(tab) {
  document.getElementById('authOverlay')?.classList.add('open');
  document.body.style.overflow = 'hidden';
  if (tab) switchAuthTab(tab);
}
function closeAuth(e) {
  const overlay = document.getElementById('authOverlay');
  if (!e || e.target === overlay) {
    overlay?.classList.remove('open');
    document.body.style.overflow = '';
  }
}
function switchAuthTab(tab) {
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('on'));
  document.querySelectorAll('.auth-panel').forEach(p => p.classList.remove('on'));
  document.querySelector(`.auth-tab[data-tab="${tab}"]`)?.classList.add('on');
  document.getElementById(`auth-${tab}`)?.classList.add('on');
  document.querySelectorAll('.auth-msg').forEach(m => { m.textContent = ''; m.className = 'auth-msg'; });
}
function doLogin() {
  const email = document.getElementById('loginEmail')?.value.trim();
  const pass  = document.getElementById('loginPass')?.value;
  const msg   = document.getElementById('loginMsg');
  if (!email || !pass) { showMsg(msg,'error','Vui lòng nhập đầy đủ thông tin.'); return; }
  const users = JSON.parse(localStorage.getItem('driplabUsers') || '[]');
  const found = users.find(u => u.email === email && u.pass === pass);
  if (!found) { showMsg(msg,'error','Email hoặc mật khẩu không đúng.'); return; }
  currentUser = { email: found.email, name: found.name };
  localStorage.setItem('driplabUser', JSON.stringify(currentUser));
  showMsg(msg,'success',`Chào mừng trở lại, ${found.name}! 👋`);
  setTimeout(() => { closeAuth(); updateAuthUI(); }, 1100);
}
function doRegister() {
  const name  = document.getElementById('regName')?.value.trim();
  const email = document.getElementById('regEmail')?.value.trim();
  const pass  = document.getElementById('regPass')?.value;
  const pass2 = document.getElementById('regPass2')?.value;
  const msg   = document.getElementById('registerMsg');
  if (!name||!email||!pass||!pass2) { showMsg(msg,'error','Vui lòng điền đầy đủ thông tin.'); return; }
  if (!email.includes('@')) { showMsg(msg,'error','Email không hợp lệ.'); return; }
  if (pass.length < 6) { showMsg(msg,'error','Mật khẩu tối thiểu 6 ký tự.'); return; }
  if (pass !== pass2) { showMsg(msg,'error','Mật khẩu xác nhận không khớp.'); return; }
  const users = JSON.parse(localStorage.getItem('driplabUsers') || '[]');
  if (users.find(u => u.email === email)) { showMsg(msg,'error','Email này đã được đăng ký.'); return; }
  users.push({ name, email, pass });
  localStorage.setItem('driplabUsers', JSON.stringify(users));
  currentUser = { email, name };
  localStorage.setItem('driplabUser', JSON.stringify(currentUser));
  showMsg(msg,'success',`Đăng ký thành công! Chào ${name} 🎉`);
  setTimeout(() => { closeAuth(); updateAuthUI(); }, 1100);
}
function doLogout() {
  currentUser = null;
  localStorage.removeItem('driplabUser');
  updateAuthUI();
  document.getElementById('userMenu')?.classList.remove('open');
}
function toggleUserMenu() {
  document.getElementById('userMenu')?.classList.toggle('open');
}
function handleLoginClick() {
  if (currentUser) toggleUserMenu();
  else openAuth('login');
}
function updateAuthUI() {
  const icon   = document.getElementById('loginIconInner');
  const dot    = document.getElementById('loginDot');
  const header = document.getElementById('userMenuHeader');
  if (currentUser) {
    if (icon) icon.textContent = '👤';
    if (dot) dot.style.display = 'block';
    if (header) header.textContent = currentUser.name || currentUser.email;
  } else {
    if (icon) icon.textContent = '🔑';
    if (dot) dot.style.display = 'none';
  }
}
function showMsg(el, type, text) {
  if (!el) return;
  el.className = 'auth-msg ' + type;
  el.textContent = text;
}

/* ============================================
   MOBILE MENU + INIT
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu
  document.getElementById('menuBtn')?.addEventListener('click', () => {
    document.getElementById('mobileMenu')?.classList.add('active');
  });
  document.getElementById('closeMenu')?.addEventListener('click', () => {
    document.getElementById('mobileMenu')?.classList.remove('active');
  });
  document.querySelectorAll('.mobile-menu a').forEach(a => {
    a.addEventListener('click', () => {
      document.getElementById('mobileMenu')?.classList.remove('active');
    });
  });

  // Search input
  const inp = document.getElementById('searchInput');
  if (inp) {
    inp.addEventListener('input', function() {
      const q = this.value.trim().toLowerCase();
      const res = document.getElementById('searchResults');
      if (!res) return;
      if (!q) { res.innerHTML = ''; res.style.display = 'none'; return; }
      const hits = PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.cat.toLowerCase().includes(q)
      ).slice(0, 5);
      if (hits.length === 0) {
        res.innerHTML = `<p style="font-size:12px;color:#aaa;padding:12px 0;">Không tìm thấy "<strong>${q}</strong>"</p>`;
      } else {
        res.innerHTML = hits.map(p => `
          <div onclick="closeSearch();window.location.href='shop.html'" style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid #f0f0f0;cursor:pointer;" onmouseover="this.style.opacity='.7'" onmouseout="this.style.opacity='1'">
            <img src="${p.img}" style="width:44px;height:44px;object-fit:cover;background:#f5f5f5;flex-shrink:0;" alt="${p.name}">
            <div>
              <p style="font-size:13px;font-weight:500;margin:0;">${p.name}</p>
              <p style="font-size:11px;color:#888;margin:2px 0 0;">${p.cat} · ${fmt(p.price)}</p>
            </div>
          </div>`).join('');
      }
      res.style.display = 'block';
    });
    inp.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeSearch();
      if (e.key === 'Enter') doSearch();
    });
  }

  // Close user menu khi click ngoài
  document.addEventListener('click', e => {
    const wrap = document.getElementById('loginWrap');
    const menu = document.getElementById('userMenu');
    if (menu && wrap && !wrap.contains(e.target)) menu.classList.remove('open');
  });

  // Close search khi click ngoài
  document.getElementById('searchOverlay')?.addEventListener('click', function(e) {
    if (e.target === this) closeSearch();
  });

  updateAuthUI();
});