document.addEventListener('DOMContentLoaded', function() {
    renderCart();
    
    document.getElementById('checkoutBtn')?.addEventListener('click', function() {
        const cart = getCart();
        if (cart.length === 0) {
            alert('Корзина пуста');
            return;
        }
        const total = getCartTotal();
        window.location.href = `payment.html?amount=${total}&source=cart`;
    });
    
    document.getElementById('clearCartBtn')?.addEventListener('click', function() {
        if (confirm('Очистить корзину?')) {
            clearCart();
            renderCart();
        }
    });
});

function renderCart() {
    const cart = getCart();
    const cartEmpty = document.getElementById('cartEmpty');
    const cartContent = document.getElementById('cartContent');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        if (cartEmpty) cartEmpty.style.display = 'block';
        if (cartContent) cartContent.style.display = 'none';
        return;
    }
    
    if (cartEmpty) cartEmpty.style.display = 'none';
    if (cartContent) cartContent.style.display = 'block';
    if (cartItems) cartItems.innerHTML = '';
    
    cart.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item glass-card';
        itemEl.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item__img" onerror="this.style.display='none'">
            <span class="cart-item__name">${item.name}</span>
            <span class="cart-item__price">${item.price.toLocaleString()} ₸</span>
            <div class="cart-item__quantity">
                <button class="quantity-minus" data-id="${item.id}">−</button>
                <span>${item.quantity}</span>
                <button class="quantity-plus" data-id="${item.id}">+</button>
            </div>
            <button class="cart-item__remove" data-id="${item.id}">✕</button>
        `;
        if (cartItems) cartItems.appendChild(itemEl);
    });
    
    if (cartTotal) cartTotal.textContent = `${getCartTotal().toLocaleString()} ₸`;
    
    document.querySelectorAll('.quantity-plus').forEach(btn => {
        btn.addEventListener('click', function() {
            updateQuantity(parseInt(this.dataset.id), 1);
            renderCart();
        });
    });
    
    document.querySelectorAll('.quantity-minus').forEach(btn => {
        btn.addEventListener('click', function() {
            updateQuantity(parseInt(this.dataset.id), -1);
            renderCart();
        });
    });
    
    document.querySelectorAll('.cart-item__remove').forEach(btn => {
        btn.addEventListener('click', function() {
            removeFromCart(parseInt(this.dataset.id));
            renderCart();
        });
    });
}