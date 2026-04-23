document.addEventListener('DOMContentLoaded', function() {
    loadTopBarbers();
    loadProductsPreview();
});

function loadTopBarbers() {
    const barbers = getBarbers();
    const container = document.getElementById('topBarbers');
    if (!container) return;
    const sorted = [...barbers].sort((a, b) => b.rating - a.rating);
    const top3 = sorted.slice(0, 3);
    top3.forEach(barber => {
        const stars = '★'.repeat(Math.floor(barber.rating)) + '☆'.repeat(5 - Math.floor(barber.rating));
        const card = document.createElement('div');
        card.className = 'barber-card glass-card';
        card.innerHTML = `
            <img src="${barber.image}" alt="${barber.name}" class="barber-card__img">
            <h3>${barber.name}</h3>
            <p class="barber-card__specialty">${barber.specialty}</p>
            <p class="barber-card__rating">${stars} ${barber.rating}</p>
            <a href="booking.html?barber=${barber.id}" class="btn btn--primary btn--small">Записаться</a>
        `;
        container.appendChild(card);
    });
}

function loadProductsPreview() {
    const products = [
        { id: 1, name: 'Pomade Strong Hold', price: 6000, image: 'https://medias.watsons.com.ph/publishing/WTCPH-50020242-back-zoom.jpg?version=1721927888' },
        { id: 7, name: 'Beard Oil', price: 4500, image: 'https://www.monamie.kz/upload/iblock/ca6/ca67ec8cc13d3aee40818a309357bf03.jpg' },
        { id: 14, name: 'Safety Razor', price: 12000, image: 'https://www.gosupps.com/media/catalog/product/cache/25/small_image/1500x1650/9df78eab33525d08d6e5fb8d27136e95/6/1/61gwBc43CGL.jpg' }
    ];
    const container = document.getElementById('productsPreview');
    if (!container) return;
    container.innerHTML = '';
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card glass-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-card__img">
            <h3>${product.name}</h3>
            <p class="product-card__price">${product.price.toLocaleString()} ₸</p>
        `;
        container.appendChild(card);
    });
}