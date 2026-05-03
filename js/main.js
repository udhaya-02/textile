// Cart helpers
function getCart() {
  try { return JSON.parse(localStorage.getItem('textura_cart')) || []; }
  catch { return []; }
}
function saveCart(cart) {
  localStorage.setItem('textura_cart', JSON.stringify(cart));
}
function addToCart(productId, size, qty = 1) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  const cart = getCart();
  const key = `${productId}_${size}`;
  const existing = cart.find(i => i.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ key, productId, size, qty, price: product.price, name: product.name, bg: product.bg, emoji: product.emoji });
  }
  saveCart(cart);
  updateCartBadge();
  showToast(`${product.name} added to cart!`);
}
function updateCartBadge() {
  const cart = getCart();
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('.cart-badge').forEach(el => {
    el.textContent = total;
    el.style.display = total > 0 ? 'flex' : 'none';
  });
}

// Toast
function showToast(msg) {
  let toast = document.getElementById('site-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'site-toast';
    toast.className = 'toast';
    toast.innerHTML = '<span class="toast-icon">✓</span><span class="toast-msg"></span>';
    document.body.appendChild(toast);
  }
  toast.querySelector('.toast-msg').textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// Header HTML
function renderHeader() {
  const headerEl = document.getElementById('site-header');
  if (!headerEl) return;
  const cartCount = getCart().reduce((s, i) => s + i.qty, 0);
  headerEl.innerHTML = `
    <header class="site-header">
      <div class="header-inner">
        <a href="index.html" class="logo">
          <div class="logo-name">TEXTURA</div>
          <div class="logo-tag">#textura</div>
        </a>
        <form class="search-bar" onsubmit="handleSearch(event)">
          <input type="text" id="search-input" placeholder="Search for products, brands and more..." autocomplete="off">
          <button type="submit">&#128269;</button>
        </form>
        <div class="header-actions">
          <div class="header-account">
            <a href="#" class="login-link">Login / Signup</a><br>
            <a href="#">My account</a>
          </div>
          <a href="cart.html" class="header-cart">
            <span class="cart-icon">🛒<span class="cart-badge" style="display:${cartCount > 0 ? 'flex' : 'none'}">${cartCount}</span></span>
            <span>Cart</span>
          </a>
        </div>
      </div>
    </header>
    <nav class="site-nav">
      <div class="nav-inner">
        <div class="nav-item">
          <a href="products.html?filter=new" class="nav-link">New Arrivals</a>
        </div>
        <div class="nav-item">
          <a href="products.html?filter=sale" class="nav-link">Offers <span class="nav-arrow">▾</span></a>
          <div class="dropdown">
            <div class="dropdown-col">
              <a href="products.html?filter=sale">All Sale Items</a>
              <a href="products.html?filter=sale&category=men">Men's Sale</a>
              <a href="products.html?filter=sale&category=women">Women's Sale</a>
              <a href="products.html?filter=sale&category=kids">Kids' Sale</a>
            </div>
          </div>
        </div>
        <div class="nav-item">
          <a href="products.html?category=men" class="nav-link">Men <span class="nav-arrow">▾</span></a>
          <div class="dropdown dropdown-multi">
            <div class="col"><div class="col-title">Tops</div><a href="products.html?category=men&type=T-Shirts">T-Shirts</a><a href="products.html?category=men&type=Polo+Shirts">Polo Shirts</a><a href="products.html?category=men&type=Shirts">Shirts</a></div>
            <div class="col"><div class="col-title">Bottoms</div><a href="products.html?category=men&type=Trousers">Trousers</a><a href="products.html?category=men&type=Jeans">Jeans</a><a href="products.html?category=men&type=Chinos">Chinos</a></div>
          </div>
        </div>
        <div class="nav-item">
          <a href="products.html?category=women" class="nav-link">Women <span class="nav-arrow">▾</span></a>
          <div class="dropdown dropdown-multi">
            <div class="col"><div class="col-title">Tops</div><a href="products.html?category=women&type=Tops">Tops & Tees</a><a href="products.html?category=women&type=Kurtas">Kurtas</a><a href="products.html?category=women&type=Blouses">Blouses</a></div>
            <div class="col"><div class="col-title">Bottoms & Dresses</div><a href="products.html?category=women&type=Dresses">Dresses</a><a href="products.html?category=women&type=Leggings">Leggings</a><a href="products.html?category=women&type=Skirts">Skirts</a></div>
          </div>
        </div>
        <div class="nav-item">
          <a href="products.html?category=kids" class="nav-link">Kids <span class="nav-arrow">▾</span></a>
          <div class="dropdown">
            <div class="dropdown-col">
              <a href="products.html?category=kids">All Kids</a>
              <a href="products.html?category=kids&type=T-Shirts">T-Shirts</a>
              <a href="products.html?category=kids&type=Dresses">Dresses</a>
              <a href="products.html?category=kids&type=Sets">Sets</a>
            </div>
          </div>
        </div>
        <div class="nav-item">
          <a href="products.html?category=accessories" class="nav-link">Accessories <span class="nav-arrow">▾</span></a>
          <div class="dropdown">
            <div class="dropdown-col">
              <a href="products.html?category=accessories&type=Belts">Belts</a>
              <a href="products.html?category=accessories&type=Scarves">Scarves</a>
              <a href="products.html?category=accessories&type=Bags">Bags</a>
              <a href="products.html?category=accessories&type=Ties">Ties</a>
            </div>
          </div>
        </div>
        <div class="nav-item">
          <a href="products.html?filter=sale" class="nav-link sale">Sale</a>
        </div>
        <div class="nav-item">
          <a href="products.html" class="nav-link shop-look">Shop The Look</a>
        </div>
      </div>
    </nav>
  `;
}

// Footer HTML
function renderFooter() {
  const el = document.getElementById('site-footer');
  if (!el) return;
  el.innerHTML = `
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="logo-name">TEXTURA</div>
            <p>Your one-stop destination for premium clothing and accessories. Quality fabrics, timeless style.</p>
          </div>
          <div class="footer-col">
            <h4>Shop</h4>
            <a href="products.html?category=men">Men</a>
            <a href="products.html?category=women">Women</a>
            <a href="products.html?category=kids">Kids</a>
            <a href="products.html?category=accessories">Accessories</a>
            <a href="products.html?filter=sale">Sale</a>
          </div>
          <div class="footer-col">
            <h4>Help</h4>
            <a href="#">FAQs</a>
            <a href="#">Shipping Policy</a>
            <a href="#">Returns & Exchange</a>
            <a href="#">Track Order</a>
            <a href="#">Size Guide</a>
          </div>
          <div class="footer-col">
            <h4>About</h4>
            <a href="#">About TEXTURA</a>
            <a href="#">Careers</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
            <a href="#">Contact Us</a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 TEXTURA. All rights reserved.</span>
          <span>Made with ♥ in India</span>
        </div>
      </div>
    </footer>
  `;
}

// Search
function handleSearch(e) {
  e.preventDefault();
  const q = document.getElementById('search-input').value.trim();
  if (q) window.location.href = `products.html?search=${encodeURIComponent(q)}`;
}

// Highlight active nav link
function highlightActiveNav() {
  const path = window.location.pathname;
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.href && link.href.includes(path.split('/').pop())) {
      link.classList.add('active');
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  updateCartBadge();
  highlightActiveNav();
});
