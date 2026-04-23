const ADMIN_PASSWORD = 'admin2024';
let currentTab = 'bookings';
let allBookings = [];
let allReviews = [];

document.addEventListener('DOMContentLoaded', function() {
    const loginSection = document.getElementById('loginSection');
    const adminContent = document.getElementById('adminContent');
    const loginBtn = document.getElementById('loginBtn');
    const passwordInput = document.getElementById('adminPassword');
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (sessionStorage.getItem('admin_logged_in') === 'true') { loginSection.style.display = 'none'; adminContent.style.display = 'block'; loadAllData(); }
    
    loginBtn.addEventListener('click', function() {
        if (passwordInput.value === ADMIN_PASSWORD) { sessionStorage.setItem('admin_logged_in', 'true'); loginSection.style.display = 'none'; adminContent.style.display = 'block'; loadAllData(); }
        else { alert('Неверный пароль'); passwordInput.value = ''; }
    });
    passwordInput.addEventListener('keypress', e => { if (e.key === 'Enter') loginBtn.click(); });
    logoutBtn.addEventListener('click', function() { sessionStorage.removeItem('admin_logged_in'); loginSection.style.display = 'block'; adminContent.style.display = 'none'; passwordInput.value = ''; });
    
    document.querySelectorAll('.admin-tab').forEach(tab => tab.addEventListener('click', function() {
        document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.admin-tab-content').forEach(c => c.classList.remove('active'));
        this.classList.add('active'); currentTab = this.dataset.tab;
        document.getElementById(currentTab + 'Tab').classList.add('active');
        renderCurrentTab();
    }));
    document.getElementById('adminSearch').addEventListener('input', function() { renderCurrentTab(this.value); });
});

function loadAllData() { allBookings = getBookings(); allReviews = getReviews(); updateStats(); renderCurrentTab(); }
function updateStats() {
    document.getElementById('totalBookings').textContent = allBookings.length;
    document.getElementById('doneBookings').textContent = allBookings.filter(b => b.done).length;
    document.getElementById('percentBookings').textContent = (allBookings.length ? Math.round((allBookings.filter(b => b.done).length / allBookings.length) * 100) : 0) + '%';
    document.getElementById('totalReviews').textContent = allReviews.length;
    const orders = JSON.parse(localStorage.getItem('axe_orders')) || [];
    document.getElementById('totalSold').textContent = orders.reduce((s, o) => s + o.items.reduce((ss, i) => ss + i.quantity, 0), 0);
}
function renderCurrentTab(q = '') { currentTab === 'bookings' ? renderBookings(q) : renderAdminReviews(q); }
function renderBookings(query) {
    const container = document.getElementById('bookingsList');
    let filtered = allBookings.filter(b => !query || b.name.toLowerCase().includes(query.toLowerCase()) || b.barber.toLowerCase().includes(query.toLowerCase()));
    filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    if (!filtered.length) { container.innerHTML = '<p style="text-align: center;">Нет записей</p>'; return; }
    container.innerHTML = '';
    filtered.forEach(b => {
        const item = document.createElement('div');
        item.className = `booking-item glass-card ${b.done ? 'done' : ''}`;
        item.innerHTML = `<div class="booking-item__info"><span class="booking-item__name">${b.name}</span><span>${b.phone||'—'}</span><span>${b.barber}</span><span>${b.service}</span><span>${b.date} ${b.time}</span><span>${b.price} ₸</span>${b.homeVisit?'<span class="booking-item__home">Выезд</span>':''}</div><div class="booking-item__actions"><label class="checkbox-label"><input type="checkbox" class="done-checkbox" data-id="${b.id}" ${b.done?'checked':''}>Выполнено</label><button class="btn-delete" data-id="${b.id}">✕</button></div>`;
        container.appendChild(item);
    });
    container.querySelectorAll('.done-checkbox').forEach(cb => cb.addEventListener('change', function() { const b = allBookings.find(b => b.id == this.dataset.id); if(b) { b.done = this.checked; saveBookings(allBookings); updateStats(); } }));
    container.querySelectorAll('.btn-delete').forEach(btn => btn.addEventListener('click', function() { if(confirm('Удалить?')) { allBookings = allBookings.filter(b => b.id != this.dataset.id); saveBookings(allBookings); updateStats(); renderBookings(document.getElementById('adminSearch').value); } }));
}
function renderAdminReviews(query) {
    const container = document.getElementById('adminReviewsList');
    let filtered = allReviews.filter(r => !query || r.name.toLowerCase().includes(query.toLowerCase()) || r.text.toLowerCase().includes(query.toLowerCase()));
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    if (!filtered.length) { container.innerHTML = '<p style="text-align: center;">Нет отзывов</p>'; return; }
    container.innerHTML = '';
    filtered.forEach(r => {
        const item = document.createElement('div');
        item.className = 'review-item glass-card';
        item.innerHTML = `<div class="review-item__info"><span class="review-item__author">${r.name}</span><span class="review-item__barber">${r.barber?'о мастере: '+r.barber:''}</span><span class="review-item__rating">${'★'.repeat(r.rating)+'☆'.repeat(5-r.rating)}</span><p class="review-item__text">${r.text}</p><span class="review-item__date">${new Date(r.date).toLocaleDateString('ru-RU')}</span></div><button class="btn-delete" data-id="${r.id}">✕</button>`;
        container.appendChild(item);
    });
    container.querySelectorAll('.btn-delete').forEach(btn => btn.addEventListener('click', function() { if(confirm('Удалить?')) { allReviews = allReviews.filter(r => r.id != this.dataset.id); saveReviews(allReviews); updateStats(); renderAdminReviews(document.getElementById('adminSearch').value); } }));
}