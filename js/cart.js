function renderCartPage() {
  const cart = getCart();
  const mainEl = document.getElementById('cart-main');
  const summaryEl = document.getElementById('order-summary');
  if (!mainEl) return;

  if (cart.length === 0) {
    mainEl.innerHTML = `
      <div class="cart-empty">
        <div class="empty-icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added anything yet. Start shopping!</p>
        <a href="products.html" class="btn btn-primary">Browse Products</a>
      </div>
    `;
    if (summaryEl) summaryEl.style.display = 'none';
    return;
  }

  if (summaryEl) summaryEl.style.display = '';

  mainEl.innerHTML = `
    <div class="cart-items">
      ${cart.map(item => {
        const product = products.find(p => p.id === item.productId);
        const itemTotal = item.price * item.qty;
        const originalPrice = product ? product.originalPrice : item.price;
        return `
          <div class="cart-item" id="item-${item.key.replace(/[^a-zA-Z0-9]/g, '_')}">
            <div class="cart-item-img" style="background:${item.bg || '#f5f5f5'}">${item.emoji || '👕'}</div>
            <div class="cart-item-info">
              <div class="cart-item-name">${item.name}</div>
              <div class="cart-item-meta">Size: ${item.size}</div>
              <div class="cart-item-price">₹${itemTotal.toLocaleString('en-IN')}</div>
              ${item.qty > 1 ? `<div class="cart-item-subprice">₹${item.price.toLocaleString('en-IN')} × ${item.qty}</div>` : ''}
            </div>
            <div class="cart-item-actions">
              <button class="remove-btn" onclick="removeItem('${item.key}')">Remove</button>
              <div class="qty-stepper">
                <button onclick="updateQtyItem('${item.key}', -1)">−</button>
                <span>${item.qty}</span>
                <button onclick="updateQtyItem('${item.key}', 1)">+</button>
              </div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  // Summary
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  const originalTotal = cart.reduce((s, i) => {
    const p = products.find(x => x.id === i.productId);
    return s + (p ? p.originalPrice : i.price) * i.qty;
  }, 0);
  const savings = originalTotal - subtotal;
  const shipping = subtotal >= 999 ? 0 : 99;
  const total = subtotal + shipping;

  const summaryBody = document.getElementById('summary-body');
  if (summaryBody) {
    summaryBody.innerHTML = `
      <div class="summary-row"><span>Subtotal (${totalQty} item${totalQty > 1 ? 's' : ''})</span><span>₹${subtotal.toLocaleString('en-IN')}</span></div>
      ${savings > 0 ? `<div class="summary-row"><span>Discount</span><span style="color:#2e7d32">−₹${savings.toLocaleString('en-IN')}</span></div>` : ''}
      <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? '<span style="color:#2e7d32">FREE</span>' : '₹' + shipping}</span></div>
      <div class="summary-divider"></div>
      <div class="summary-total"><span>Total</span><span>₹${total.toLocaleString('en-IN')}</span></div>
      ${savings > 0 ? `<div class="summary-saving">🎉 You're saving ₹${savings.toLocaleString('en-IN')} on this order!</div>` : ''}
      ${shipping > 0 ? `<div class="summary-saving" style="color:var(--text-muted)">Add ₹${(999 - subtotal).toLocaleString('en-IN')} more for free shipping</div>` : ''}
    `;
  }
}

function removeItem(key) {
  const cart = getCart().filter(i => i.key !== key);
  saveCart(cart);
  updateCartBadge();
  renderCartPage();
  showToast('Item removed from cart');
}

function updateQtyItem(key, delta) {
  const cart = getCart();
  const item = cart.find(i => i.key === key);
  if (!item) return;
  item.qty = Math.max(1, Math.min(10, item.qty + delta));
  saveCart(cart);
  updateCartBadge();
  renderCartPage();
}

document.addEventListener('DOMContentLoaded', () => {
  renderCartPage();

  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      showToast('Checkout coming soon! Thank you for shopping at TEXTURA.');
    });
  }
});
