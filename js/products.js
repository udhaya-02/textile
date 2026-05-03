// State
let state = {
  category: null,
  type: null,
  filter: null,
  search: null,
  sizes: new Set(),
  colors: new Set(),
  minPrice: null,
  maxPrice: null,
  sort: 'new',
  perPage: 24,
  page: 1,
};

// Parse URL params on load
function parseUrlParams() {
  const params = new URLSearchParams(window.location.search);
  state.category = params.get('category');
  state.type = params.get('type');
  state.filter = params.get('filter');
  state.search = params.get('search');
}

function applyFilters() {
  let result = [...products];

  if (state.category) result = result.filter(p => p.category === state.category);
  if (state.type) result = result.filter(p => p.type === decodeURIComponent(state.type));
  if (state.filter === 'new') result = result.filter(p => p.isNew);
  if (state.filter === 'sale') result = result.filter(p => p.isSale);
  if (state.search) {
    const q = state.search.toLowerCase();
    result = result.filter(p => p.name.toLowerCase().includes(q) || p.type.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  }
  if (state.sizes.size > 0) result = result.filter(p => p.sizes.some(s => state.sizes.has(s)));
  if (state.minPrice !== null) result = result.filter(p => p.price >= state.minPrice);
  if (state.maxPrice !== null) result = result.filter(p => p.price <= state.maxPrice);

  // Sort
  if (state.sort === 'price-asc') result.sort((a, b) => a.price - b.price);
  else if (state.sort === 'price-desc') result.sort((a, b) => b.price - a.price);
  else if (state.sort === 'new') result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
  else if (state.sort === 'discount') result.sort((a, b) => (b.originalPrice - b.price) - (a.originalPrice - a.price));

  return result;
}

function renderProductCard(p) {
  const discount = p.originalPrice > p.price ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
  return `
    <div class="product-card">
      <a href="product-detail.html?id=${p.id}">
        <div class="product-img-wrap">
          <div class="product-img" style="background:${p.bg}">${p.emoji}</div>
          ${p.isNew ? '<span class="product-badge badge-new">New</span>' : ''}
          ${p.isSale && !p.isNew ? '<span class="product-badge badge-sale">Sale</span>' : ''}
          <button class="wishlist-btn" onclick="event.preventDefault();toggleWishlist(this)">♡</button>
          <button class="quick-add-btn" onclick="event.preventDefault();openSizeModal('${p.id}')">Quick Add</button>
        </div>
        <div class="product-info">
          <div class="product-name">${p.name}</div>
          <div class="product-price">
            <span class="price-current">₹${p.price.toLocaleString('en-IN')}</span>
            ${discount > 0 ? `<span class="price-original">₹${p.originalPrice.toLocaleString('en-IN')}</span><span class="price-discount">${discount}% off</span>` : ''}
          </div>
        </div>
      </a>
    </div>
  `;
}

function renderProducts() {
  const filtered = applyFilters();
  const total = filtered.length;
  const totalPages = Math.ceil(total / state.perPage);
  if (state.page > totalPages) state.page = Math.max(1, totalPages);

  const start = (state.page - 1) * state.perPage;
  const end = Math.min(start + state.perPage, total);
  const pageProducts = filtered.slice(start, end);

  // Count text
  const countEl = document.getElementById('product-count');
  if (countEl) countEl.innerHTML = total > 0
    ? `Showing <strong>${start + 1} – ${end}</strong> of <strong>${total}</strong> products`
    : 'No products found';

  // Grid
  const grid = document.getElementById('products-grid');
  if (!grid) return;
  if (pageProducts.length === 0) {
    grid.innerHTML = `<div class="empty-state"><div class="empty-icon">🔍</div><h3>No products found</h3><p>Try adjusting your filters or search term.</p></div>`;
  } else {
    grid.innerHTML = pageProducts.map(renderProductCard).join('');
  }

  renderPagination(totalPages);
  renderActiveFilterTags(filtered.length, total);
}

function renderPagination(totalPages) {
  const el = document.getElementById('pagination');
  if (!el) return;
  if (totalPages <= 1) { el.innerHTML = ''; return; }

  let html = `<button class="page-btn" ${state.page === 1 ? 'disabled' : ''} onclick="goToPage(${state.page - 1})">‹ Prev</button>`;
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || Math.abs(i - state.page) <= 1) {
      html += `<button class="page-btn ${i === state.page ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
    } else if (Math.abs(i - state.page) === 2) {
      html += `<span class="page-btn" style="border:none;cursor:default">…</span>`;
    }
  }
  html += `<button class="page-btn" ${state.page === totalPages ? 'disabled' : ''} onclick="goToPage(${state.page + 1})">Next ›</button>`;
  el.innerHTML = html;
}

function goToPage(n) {
  state.page = n;
  renderProducts();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Filter sidebar setup
function setupFilters() {
  const allTypes = [...new Set(products.map(p => p.type))].sort();
  const allSizes = [...new Set(products.flatMap(p => p.sizes))];
  const numericSizes = allSizes.filter(s => !isNaN(s)).sort((a, b) => +a - +b);
  const alphaSizes = allSizes.filter(s => isNaN(s)).sort((a, b) => {
    const order = ['XS','S','M','L','XL','XXL','2Y','4Y','6Y','8Y','10Y','12Y','One Size','Free Size'];
    return order.indexOf(a) - order.indexOf(b);
  });
  const orderedSizes = [...alphaSizes, ...numericSizes];

  const typeFilter = document.getElementById('type-filter-list');
  if (typeFilter) {
    const typesForCategory = state.category
      ? [...new Set(products.filter(p => p.category === state.category).map(p => p.type))].sort()
      : allTypes;
    typeFilter.innerHTML = typesForCategory.slice(0, 6).map(t => `
      <div class="filter-option">
        <label><input type="checkbox" class="type-cb" value="${t}" ${state.type === t ? 'checked' : ''}> ${t}</label>
        <span class="filter-count">${products.filter(p => p.type === t).length}</span>
      </div>
    `).join('');
    document.querySelectorAll('.type-cb').forEach(cb => {
      cb.addEventListener('change', () => {
        state.type = cb.checked ? cb.value : null;
        if (!cb.checked) document.querySelectorAll('.type-cb').forEach(c => c.checked = false);
        state.page = 1;
        renderProducts();
      });
    });
  }

  const sizeFilter = document.getElementById('size-filter-list');
  if (sizeFilter) {
    sizeFilter.innerHTML = orderedSizes.slice(0, 8).map(s => `
      <div class="filter-option">
        <label><input type="checkbox" class="size-cb" value="${s}"> ${s}</label>
        <span class="filter-count">${products.filter(p => p.sizes.includes(s)).length}</span>
      </div>
    `).join('');
    document.querySelectorAll('.size-cb').forEach(cb => {
      cb.addEventListener('change', () => {
        if (cb.checked) state.sizes.add(cb.value);
        else state.sizes.delete(cb.value);
        state.page = 1;
        renderProducts();
      });
    });
  }

  // Category checkboxes
  document.querySelectorAll('.cat-cb').forEach(cb => {
    if (state.category === cb.value) cb.checked = true;
    cb.addEventListener('change', () => {
      state.category = cb.checked ? cb.value : null;
      if (!cb.checked) document.querySelectorAll('.cat-cb').forEach(c => c.checked = false);
      state.page = 1;
      renderProducts();
      setupFilters(); // refresh type list
    });
  });

  // Fresh/Sale checkbox
  const newCb = document.getElementById('filter-new');
  const saleCb = document.getElementById('filter-sale');
  if (newCb) { newCb.checked = state.filter === 'new'; newCb.addEventListener('change', () => { state.filter = newCb.checked ? 'new' : null; if (newCb.checked && saleCb) saleCb.checked = false; state.page = 1; renderProducts(); }); }
  if (saleCb) { saleCb.checked = state.filter === 'sale'; saleCb.addEventListener('change', () => { state.filter = saleCb.checked ? 'sale' : null; if (saleCb.checked && newCb) newCb.checked = false; state.page = 1; renderProducts(); }); }

  // Price
  const minEl = document.getElementById('price-min');
  const maxEl = document.getElementById('price-max');
  function applyPrice() {
    state.minPrice = minEl && minEl.value ? +minEl.value : null;
    state.maxPrice = maxEl && maxEl.value ? +maxEl.value : null;
    state.page = 1;
    renderProducts();
  }
  if (minEl) minEl.addEventListener('change', applyPrice);
  if (maxEl) maxEl.addEventListener('change', applyPrice);

  // Sort
  const sortSel = document.getElementById('sort-select');
  if (sortSel) { sortSel.value = state.sort; sortSel.addEventListener('change', () => { state.sort = sortSel.value; state.page = 1; renderProducts(); }); }

  // Per page
  const perSel = document.getElementById('per-page-select');
  if (perSel) { perSel.value = state.perPage; perSel.addEventListener('change', () => { state.perPage = +perSel.value; state.page = 1; renderProducts(); }); }

  // Clear all
  const clearBtn = document.getElementById('clear-all');
  if (clearBtn) clearBtn.addEventListener('click', () => {
    state.category = null; state.type = null; state.filter = null; state.search = null;
    state.sizes.clear(); state.colors.clear(); state.minPrice = null; state.maxPrice = null;
    state.page = 1;
    document.querySelectorAll('.filter-sidebar input[type="checkbox"]').forEach(cb => cb.checked = false);
    if (minEl) minEl.value = ''; if (maxEl) maxEl.value = '';
    renderProducts();
  });

  // Collapsible filter groups
  document.querySelectorAll('.filter-group-header').forEach(header => {
    header.addEventListener('click', () => {
      header.closest('.filter-group').classList.toggle('collapsed');
    });
  });
}

function renderActiveFilterTags() {
  const container = document.getElementById('active-filters');
  if (!container) return;
  const tags = [];
  if (state.category) tags.push({ label: state.category.charAt(0).toUpperCase() + state.category.slice(1), clear: () => { state.category = null; } });
  if (state.type) tags.push({ label: state.type, clear: () => { state.type = null; } });
  if (state.filter) tags.push({ label: state.filter === 'new' ? 'New Arrivals' : 'On Sale', clear: () => { state.filter = null; } });
  if (state.search) tags.push({ label: `"${state.search}"`, clear: () => { state.search = null; } });
  state.sizes.forEach(s => tags.push({ label: `Size: ${s}`, clear: () => state.sizes.delete(s) }));

  container.innerHTML = tags.map((t, i) => `
    <span class="filter-tag">${t.label} <span class="filter-tag-remove" data-idx="${i}">×</span></span>
  `).join('');
  container.querySelectorAll('.filter-tag-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      tags[+btn.dataset.idx].clear();
      state.page = 1;
      renderProducts();
    });
  });
}

// Quick-add size modal
function openSizeModal(productId) {
  const p = products.find(x => x.id === productId);
  if (!p) return;
  const existing = document.getElementById('size-modal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'size-modal';
  modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:9000;display:flex;align-items:center;justify-content:center';
  modal.innerHTML = `
    <div style="background:#fff;border-radius:4px;padding:32px;max-width:360px;width:90%;position:relative">
      <button onclick="document.getElementById('size-modal').remove()" style="position:absolute;top:12px;right:16px;font-size:20px;cursor:pointer;color:#aaa">×</button>
      <h3 style="font-family:'Playfair Display',serif;font-size:18px;margin-bottom:4px">${p.name}</h3>
      <p style="font-size:13px;color:#666;margin-bottom:20px">Select a size to add to cart</p>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:24px">
        ${p.sizes.map(s => `<button onclick="addToCart('${productId}','${s}');document.getElementById('size-modal').remove()" style="padding:8px 16px;border:1px solid #e0e0e0;border-radius:2px;font-size:13px;cursor:pointer;transition:all 0.15s" onmouseover="this.style.borderColor='#F5A623';this.style.color='#F5A623'" onmouseout="this.style.borderColor='#e0e0e0';this.style.color='#1a1a1a'">${s}</button>`).join('')}
      </div>
      <a href="product-detail.html?id=${productId}" style="font-size:13px;color:#F5A623;font-weight:500">View full details →</a>
    </div>
  `;
  modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
  document.body.appendChild(modal);
}

function toggleWishlist(btn) {
  btn.textContent = btn.textContent === '♥' ? '♡' : '♥';
  btn.style.color = btn.textContent === '♥' ? '#E53935' : '';
}

// Banner title based on filters
function updateBannerTitle() {
  const titles = {
    men: { title: 'Men\'s Collection', sub: 'Shirts, Polos, Trousers & more', emoji: '👔' },
    women: { title: 'Women\'s Collection', sub: 'Tops, Dresses, Kurtas & more', emoji: '👗' },
    kids: { title: 'Kids\' Collection', sub: 'Tees, Frocks, Sets & more', emoji: '🧒' },
    accessories: { title: 'Accessories', sub: 'Belts, Scarves, Bags & more', emoji: '👜' },
  };
  const filters = { new: { title: 'New Arrivals', sub: 'Fresh styles just landed', emoji: '✨' }, sale: { title: 'Sale', sub: 'Up to 50% off on selected items', emoji: '🏷️' } };
  const search = state.search ? { title: `Search: "${state.search}"`, sub: 'Showing results for your query', emoji: '🔍' } : null;
  const info = search || filters[state.filter] || titles[state.category] || { title: 'All Products', sub: 'Browse our full collection', emoji: '🛍️' };

  const titleEl = document.getElementById('banner-title');
  const subEl = document.getElementById('banner-sub');
  const emojiEl = document.getElementById('banner-emoji');
  if (titleEl) titleEl.textContent = info.title;
  if (subEl) subEl.textContent = info.sub;
  if (emojiEl) emojiEl.textContent = info.emoji;
}

document.addEventListener('DOMContentLoaded', () => {
  parseUrlParams();
  setupFilters();
  updateBannerTitle();
  renderProducts();
});
