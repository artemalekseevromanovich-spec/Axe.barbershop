document.addEventListener('DOMContentLoaded', function() {
    loadBarbersList();
    loadReviews();
    document.getElementById('reviewForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('reviewName').value.trim();
        const barber = document.getElementById('reviewBarber').value;
        const rating = parseInt(document.getElementById('reviewRating').value);
        const text = document.getElementById('reviewText').value.trim();
        if (!name || !barber || !text) { alert('Заполните все поля'); return; }
        const reviews = getReviews();
        reviews.push({ id: Date.now(), name, barber, rating, text, date: new Date().toISOString() });
        saveReviews(reviews);
        loadReviews();
        this.reset();
        alert('Спасибо за отзыв!');
    });
});

function loadBarbersList() {
    const barbers = getBarbers();
    const select = document.getElementById('reviewBarber');
    barbers.forEach(b => { const opt = document.createElement('option'); opt.value = b.name; opt.textContent = `${b.name} (${b.specialty})`; select.appendChild(opt); });
}

function loadReviews() {
    const reviews = getReviews();
    const container = document.getElementById('reviewsGrid');
    if (!container) return;
    if (reviews.length === 0) { container.innerHTML = '<p style="text-align: center; grid-column: 1/-1; color: var(--text-secondary);">Пока нет отзывов. Будьте первым!</p>'; return; }
    reviews.sort((a, b) => new Date(b.date) - new Date(a.date));
    container.innerHTML = '';
    reviews.forEach(r => {
        const stars = '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating);
        const card = document.createElement('div');
        card.className = 'review-card glass-card';
        card.innerHTML = `<p class="review-card__rating">${stars}</p><p class="review-card__barber">Мастер: ${r.barber}</p><p class="review-card__text">"${r.text}"</p><p class="review-card__author">${r.name}</p><p class="review-card__date">${new Date(r.date).toLocaleDateString('ru-RU')}</p>`;
        container.appendChild(card);
    });
}