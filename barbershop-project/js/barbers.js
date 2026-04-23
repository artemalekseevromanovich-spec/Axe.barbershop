document.addEventListener('DOMContentLoaded', function() {
    loadBarbers();
    loadVipBarbers();
});

const barbersData = [
    { id: 1, name: 'Александр', specialty: 'Классические стрижки', experience: '12 лет', rating: 4.9, image: 'images/barbers/barber1.jpg', description: 'Мастер классического барберинга. Специализация: строгие деловые стрижки, работа с ножницами.' },
    { id: 2, name: 'Максим', specialty: 'Fade эксперт', experience: '8 лет', rating: 4.8, image: 'images/barbers/barber2.jpg', description: 'Король плавных переходов. Любой фейд — от низкого до высокого — исполняет идеально.' },
    { id: 3, name: 'Дмитрий', specialty: 'Борода и бритьё', experience: '10 лет', rating: 4.9, image: 'images/barbers/barber3.jpg', description: 'Эксперт по уходу за бородой. Королевское бритьё с распариванием и массажем.' },
    { id: 4, name: 'Артур', specialty: 'Универсал', experience: '6 лет', rating: 4.7, image: 'images/barbers/barber4.jpg', description: 'Мастер на все руки. Стрижки любой сложности, оформление бороды, укладка.' },
    { id: 5, name: 'Роман', specialty: 'Креативные стрижки', experience: '5 лет', rating: 4.6, image: 'images/barbers/barber5.jpg', description: 'Любит эксперименты. Авторские стрижки, выбривание рисунков, нестандартные решения.' },
    { id: 6, name: 'Егор', specialty: 'Моделирование бороды', experience: '7 лет', rating: 4.8, image: 'images/barbers/barber6.jpg', description: 'Художник по бородам. Создаст идеальную форму под ваш тип лица.' },
    { id: 7, name: 'Никита', specialty: 'Современные стили', experience: '4 года', rating: 4.5, image: 'images/barbers/barber7.jpg', description: 'В тренде всех новинок. Crop, mullet, undercut — сделает модно и качественно.' },
    { id: 8, name: 'Даниил', specialty: 'Детские стрижки', experience: '5 лет', rating: 4.9, image: 'images/barbers/barber8.jpg', description: 'Умеет найти подход к самым маленьким клиентам. Быстро, аккуратно, без слёз.' },
    { id: 9, name: 'Илья', specialty: 'Укладка и стайлинг', experience: '3 года', rating: 4.6, image: 'images/barbers/barber9.jpg', description: 'Мастер по укладкам. Свадебные, вечерние, повседневные — любые образы.' },
    { id: 10, name: 'Владимир', specialty: 'Сложное окрашивание', experience: '9 лет', rating: 4.7, image: 'images/barbers/barber10.jpg', description: 'Колорист. Камуфляж седины, сложные техники окрашивания мужских волос.' }
];

const vipBarbersData = [
    { id: 101, name: 'Арнольд', specialty: 'VIP-мастер', experience: '15 лет', rating: 5.0, image: 'images/barbers/vip1.jpg', description: 'Легенда барберинга. Работал в Нью-Йорке, Лондоне, Дубае. Владелец собственной школы.' },
    { id: 102, name: 'Джейсон', specialty: 'Fade-гуру', experience: '12 лет', rating: 5.0, image: 'images/barbers/vip2.jpg', description: 'Призёр международных чемпионатов по барберингу. Его фейды называют эталонными.' },
    { id: 103, name: 'Морган', specialty: 'Борода-бог', experience: '14 лет', rating: 4.9, image: 'images/barbers/vip3.jpg', description: 'Специалист по голливудским бородам. Работал со звёздами кино и спорта.' },
    { id: 104, name: 'Виктор', specialty: 'Бритьё опасной бритвой', experience: '18 лет', rating: 5.0, image: 'images/barbers/vip4.jpg', description: 'Мастер классического опасного бритья. Ученик старой итальянской школы.' },
    { id: 105, name: 'Стивен', specialty: 'Тримминг и дизайн', experience: '11 лет', rating: 4.9, image: 'images/barbers/vip5.jpg', description: 'Создаёт уникальные дизайны на волосах. Победитель конкурса "Лучший дизайн 2025".' }
];

function loadBarbers() {
    const container = document.getElementById('barbersGrid');
    if (!container) return;
    barbersData.forEach(barber => container.appendChild(createBarberCard(barber)));
}

function loadVipBarbers() {
    const container = document.getElementById('vipBarbersGrid');
    if (!container) return;
    vipBarbersData.forEach(barber => container.appendChild(createBarberCard(barber, true)));
}

function createBarberCard(barber, isVip = false) {
    const stars = '★'.repeat(Math.floor(barber.rating)) + '☆'.repeat(5 - Math.floor(barber.rating));
    const card = document.createElement('div');
    card.className = 'barber-card glass-card';
    card.innerHTML = `
        <img src="${barber.image}" alt="${barber.name}" class="barber-card__img">
        ${isVip ? '<span class="vip-badge">VIP</span>' : ''}
        <h3>${barber.name}</h3>
        <p class="barber-card__specialty">${barber.specialty}</p>
        <p class="barber-card__experience">Стаж: ${barber.experience}</p>
        <p class="barber-card__desc">${barber.description}</p>
        <p class="barber-card__rating">${stars} ${barber.rating}</p>
        <a href="booking.html?barber=${barber.id}" class="btn btn--primary btn--small">Записаться</a>
    `;
    return card;
}