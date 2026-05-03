function getProductId() {
  return new URLSearchParams(window.location.search).get('id');
}

function renderProductDetail(p) {
  document.title = `${p.name} — TEXTURA`;

  // breadcrumb
  const bc = document.getElementById('breadcrumb-detail');
  if (bc) bc.innerHTML = `
    <a href="index.html">Home</a><span>›</span>
    <a href="products.html?category=${p.category}">${p.category.charAt(0).toUpperCase()+p.category.slice(1)}</a><span>›</span>
    <a href="products.html?category=${p.category}&type=${encodeURIComponent(p.type)}">${p.type}</a><span>›</span>
    <span>${p.name}</span>
  `;

  const discount = p.originalPrice > p.price ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;

  const container = document.getElementById('product-detail-container');
  if (!container) return;

  container.innerHTML = `
    <div class="detail-layout">
      <!-- Gallery -->
      <div class="detail-gallery">
        <div class="gallery-main" id="gallery-main" style="background:${p.bg}">
          <span class="gallery-main-emoji">${p.emoji}</span>
          ${p.isNew ? '<span class="product-badge badge-new" style="position:absolute;top:16px;left:16px">New</span>' : ''}
          ${p.isSale ? '<span class="product-badge badge-sale" style="position:absolute;top:${p.isNew ? "48px" : "16px"};left:16px">Sale</span>' : ''}
        </div>
        <div class="gallery-thumbs" id="gallery-thumbs">
          ${[p.bg, p.bg.replace('135deg', '160deg'), p.bg.replace('135deg', '110deg')].map((bg, i) => `
            <div class="gallery-thumb ${i === 0 ? 'active' : ''}" onclick="switchThumb(this, '${bg.replace(/'/g, "\\'")}')" style="background:${bg}">${p.emoji}</div>
          `).join('')}
        </div>
      </div>

      <!-- Info -->
      <div class="detail-info">
        <p class="detail-category">${p.category.toUpperCase()} / ${p.type.toUpperCase()}</p>
        <h1 class="detail-name">${p.name}</h1>

        <div class="detail-price-row">
          <span class="detail-price">₹${p.price.toLocaleString('en-IN')}</span>
          ${discount > 0 ? `
            <span class="detail-price-original">₹${p.originalPrice.toLocaleString('en-IN')}</span>
            <span class="detail-discount-badge">${discount}% OFF</span>
          ` : ''}
        </div>
        ${discount > 0 ? `<p class="detail-savings">You save ₹${(p.originalPrice - p.price).toLocaleString('en-IN')}</p>` : ''}

        <div class="detail-divider"></div>

        <!-- Colors -->
        <div class="detail-section">
          <p class="detail-label">Color: <strong id="selected-color-name">Select a color</strong></p>
          <div class="color-swatches">
            ${p.colors.map((c, i) => `
              <div class="color-swatch ${i === 0 ? 'active' : ''}" style="background:${c}" data-color="${c}" onclick="selectColor(this)"></div>
            `).join('')}
          </div>
        </div>

        <!-- Sizes -->
        <div class="detail-section">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <p class="detail-label">Size: <strong id="selected-size-name">Select a size</strong></p>
            <a href="#" style="font-size:12px;color:var(--gold)">Size Guide</a>
          </div>
          <div class="size-options" id="size-options">
            ${p.sizes.map(s => `<button class="size-btn" onclick="selectSize(this,'${s}')">${s}</button>`).join('')}
          </div>
        </div>

        <!-- Quantity + Add to Cart -->
        <div class="detail-section">
          <div class="qty-add-row">
            <div class="qty-stepper">
              <button onclick="changeQty(-1)">−</button>
              <span id="qty-display">1</span>
              <button onclick="changeQty(1)">+</button>
            </div>
            <button class="btn btn-primary add-to-cart-detail" onclick="handleAddToCart('${p.id}')">Add to Cart</button>
            <button class="wishlist-full-btn" onclick="this.textContent=this.textContent==='♥ Saved'?'♡ Wishlist':'♥ Saved';this.classList.toggle('saved')">♡ Wishlist</button>
          </div>
        </div>

        <div class="detail-divider"></div>

        <!-- Description -->
        <div class="detail-section">
          <h3 class="detail-section-title">Product Description</h3>
          <p class="detail-desc">${p.desc}</p>
        </div>

        <!-- Features -->
        <div class="detail-section">
          <h3 class="detail-section-title">Key Features</h3>
          <ul class="detail-features">
            <li>✓ Premium quality fabric</li>
            <li>✓ Comfortable fit for all-day wear</li>
            <li>✓ Easy care — machine washable</li>
            <li>✓ Available in multiple colours and sizes</li>
          </ul>
        </div>

        <!-- Delivery Info -->
        <div class="detail-delivery">
          <div class="delivery-item"><span>🚚</span><span>Free delivery on orders above ₹999</span></div>
          <div class="delivery-item"><span>↩️</span><span>Easy 30-day returns & exchanges</span></div>
          <div class="delivery-item"><span>✅</span><span>100% authentic products guaranteed</span></div>
        </div>
      </div>
    </div>
  `;

  // init selected color display
  if (p.colors.length > 0) {
    document.getElementById('selected-color-name').textContent = colorName(p.colors[0]);
  }
}

function colorName(hex) {
  const names = { '#FFFFFF': 'White', '#000000': 'Black', '#1A1A1A': 'Black', '#2196F3': 'Blue', '#E53935': 'Red', '#4CAF50': 'Green', '#F44336': 'Red', '#9C27B0': 'Purple', '#FF9800': 'Orange', '#E91E63': 'Pink', '#795548': 'Brown', '#607D8B': 'Grey', '#37474F': 'Dark Grey', '#546E7A': 'Slate', '#1565C0': 'Navy', '#2C3E8C': 'Navy Blue', '#9E9E9E': 'Grey', '#4E342E': 'Dark Brown', '#F5A623': 'Gold', '#B71C1C': 'Dark Red' };
  return names[hex] || 'Colour';
}

let selectedSize = null;
let qty = 1;

function selectSize(btn, size) {
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  selectedSize = size;
  document.getElementById('selected-size-name').textContent = size;
}

function selectColor(swatch) {
  document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
  swatch.classList.add('active');
  document.getElementById('selected-color-name').textContent = colorName(swatch.dataset.color);
}

function changeQty(delta) {
  qty = Math.max(1, Math.min(10, qty + delta));
  document.getElementById('qty-display').textContent = qty;
}

function handleAddToCart(productId) {
  if (!selectedSize) { showToast('Please select a size first'); return; }
  for (let i = 0; i < qty; i++) addToCart(productId, selectedSize);
}

function switchThumb(thumb, bg) {
  document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
  const main = document.getElementById('gallery-main');
  if (main) main.style.background = bg;
}

function renderRelated(currentProduct) {
  const related = products
    .filter(p => p.id !== currentProduct.id && (p.category === currentProduct.category || p.type === currentProduct.type))
    .slice(0, 4);
  const grid = document.getElementById('related-grid');
  if (!grid || related.length === 0) return;
  grid.innerHTML = related.map(p => {
    const d = p.originalPrice > p.price ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
    return `
      <div class="product-card">
        <a href="product-detail.html?id=${p.id}">
          <div class="product-img-wrap">
            <div class="product-img" style="background:${p.bg}">${p.emoji}</div>
            ${p.isNew ? '<span class="product-badge badge-new">New</span>' : ''}
            <button class="wishlist-btn" onclick="event.preventDefault();this.textContent=this.textContent==='♥'?'♡':'♥'">♡</button>
            <button class="quick-add-btn" onclick="event.preventDefault();addToCart('${p.id}','M')">Quick Add</button>
          </div>
          <div class="product-info">
            <div class="product-name">${p.name}</div>
            <div class="product-price">
              <span class="price-current">₹${p.price.toLocaleString('en-IN')}</span>
              ${d > 0 ? `<span class="price-original">₹${p.originalPrice.toLocaleString('en-IN')}</span><span class="price-discount">${d}% off</span>` : ''}
            </div>
          </div>
        </a>
      </div>
    `;
  }).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  const id = getProductId();
  const p = products.find(x => x.id === id);
  if (!p) {
    document.getElementById('product-detail-container').innerHTML = `<div class="empty-state" style="text-align:center;padding:80px 24px"><div style="font-size:56px">😕</div><h3 style="margin:16px 0 8px">Product not found</h3><a href="products.html" class="btn btn-primary">Back to Products</a></div>`;
    return;
  }
  renderProductDetail(p);
  renderRelated(p);
});
