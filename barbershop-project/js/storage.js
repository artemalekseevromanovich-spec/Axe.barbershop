// Хранилище записей
function getBookings() {
    const data = localStorage.getItem('axe_bookings');
    return data ? JSON.parse(data) : [];
}

function saveBookings(bookings) {
    localStorage.setItem('axe_bookings', JSON.stringify(bookings));
}

// Хранилище отзывов
function getReviews() {
    const data = localStorage.getItem('axe_reviews');
    return data ? JSON.parse(data) : [];
}

function saveReviews(reviews) {
    localStorage.setItem('axe_reviews', JSON.stringify(reviews));
}

// Хранилище барберов
function getBarbers() {
    const data = localStorage.getItem('axe_barbers');
    if (data) {
        return JSON.parse(data);
    }
    const defaultBarbers = [
        { id: 1, name: 'Александр', specialty: 'Классические стрижки', experience: '12 лет', rating: 4.9, image: 'images/barbers/barber1.jpg', description: 'Мастер классического барберинга.' },
        { id: 2, name: 'Максим', specialty: 'Fade эксперт', experience: '8 лет', rating: 4.8, image: 'images/barbers/barber2.jpg', description: 'Король плавных переходов.' },
        { id: 3, name: 'Дмитрий', specialty: 'Борода и бритьё', experience: '10 лет', rating: 4.9, image: 'images/barbers/barber3.jpg', description: 'Эксперт по уходу за бородой.' },
        { id: 4, name: 'Артур', specialty: 'Универсал', experience: '6 лет', rating: 4.7, image: 'images/barbers/barber4.jpg', description: 'Мастер на все руки.' },
        { id: 5, name: 'Роман', specialty: 'Креативные стрижки', experience: '5 лет', rating: 4.6, image: 'images/barbers/barber5.jpg', description: 'Любит эксперименты.' },
        { id: 6, name: 'Егор', specialty: 'Моделирование бороды', experience: '7 лет', rating: 4.8, image: 'images/barbers/barber6.jpg', description: 'Художник по бородам.' },
        { id: 7, name: 'Никита', specialty: 'Современные стили', experience: '4 года', rating: 4.5, image: 'images/barbers/barber7.jpg', description: 'В тренде всех новинок.' },
        { id: 8, name: 'Даниил', specialty: 'Детские стрижки', experience: '5 лет', rating: 4.9, image: 'images/barbers/barber8.jpg', description: 'Умеет найти подход к детям.' },
        { id: 9, name: 'Илья', specialty: 'Укладка и стайлинг', experience: '3 года', rating: 4.6, image: 'images/barbers/barber9.jpg', description: 'Мастер по укладкам.' },
        { id: 10, name: 'Владимир', specialty: 'Сложное окрашивание', experience: '9 лет', rating: 4.7, image: 'images/barbers/barber10.jpg', description: 'Колорист.' }
    ];
    saveBarbers(defaultBarbers);
    return defaultBarbers;
}

function saveBarbers(barbers) {
    localStorage.setItem('axe_barbers', JSON.stringify(barbers));
}