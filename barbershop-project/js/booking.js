document.addEventListener('DOMContentLoaded', function() {
    loadBarbersList();
    
    const homeVisitCheckbox = document.getElementById('homeVisit');
    const addressGroup = document.getElementById('addressGroup');
    const serviceSelect = document.getElementById('serviceSelect');
    const barberSelect = document.getElementById('barberSelect');
    const addCartCheckbox = document.getElementById('addCartToBooking');
    const totalPriceEl = document.getElementById('totalPrice');
    const dateInput = document.getElementById('bookingDate');
    
    // Устанавливаем минимальную дату (сегодня)
    dateInput.min = new Date().toISOString().split('T')[0];
    
    // Обработчик выезда на дом
    homeVisitCheckbox.addEventListener('change', function() {
        addressGroup.style.display = this.checked ? 'block' : 'none';
        updateTotalPrice();
    });
    
    // Обработчики изменения цены
    serviceSelect.addEventListener('change', updateTotalPrice);
    barberSelect.addEventListener('change', updateTotalPrice);
    addCartCheckbox.addEventListener('change', updateTotalPrice);
    
    // Функция обновления итоговой цены
    function updateTotalPrice() {
        const selectedOption = serviceSelect.options[serviceSelect.selectedIndex];
        let price = parseInt(selectedOption.dataset.price) || 0;
        
        // VIP-наценка 50%
        const selectedBarber = barberSelect.value;
        const vipBarbers = ['Арнольд', 'Джейсон', 'Морган', 'Виктор', 'Стивен'];
        if (vipBarbers.includes(selectedBarber)) {
            price = Math.round(price * 1.5);
        }
        
        // Наценка за выезд на дом 30%
        if (homeVisitCheckbox.checked) {
            price = Math.round(price * 1.3);
        }
        
        // Добавляем товары из корзины
        if (addCartCheckbox && addCartCheckbox.checked) {
            const cartTotal = typeof getCartTotal === 'function' ? getCartTotal() : 0;
            price += cartTotal;
        }
        
        totalPriceEl.textContent = price.toLocaleString() + ' ₸';
    }
    
    // Обработчик отправки формы
    document.getElementById('bookingForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('clientName').value.trim();
        const phone = document.getElementById('clientPhone').value.trim();
        const barber = barberSelect.value;
        const service = serviceSelect.value;
        const date = dateInput.value;
        const time = document.getElementById('bookingTime').value;
        const homeVisit = homeVisitCheckbox.checked;
        const address = homeVisit ? document.getElementById('clientAddress').value.trim() : null;
        const addCart = addCartCheckbox.checked;
        
        // Валидация
        if (!name || !phone || !barber || !service || !date || !time) {
            alert('Заполните все обязательные поля');
            return;
        }
        
        if (homeVisit && !address) {
            alert('Укажите адрес для выезда мастера');
            return;
        }
        
        // Проверка телефона (простая)
        if (phone.length < 10) {
            alert('Введите корректный номер телефона');
            return;
        }
        
        const bookings = getBookings();
        const totalPrice = parseInt(totalPriceEl.textContent.replace(/[^0-9]/g, ''));
        
        // Создаём новую запись
        const newBooking = {
            id: Date.now(),
            name,
            phone,
            barber,
            service,
            date,
            time,
            homeVisit,
            address: homeVisit ? address : null,
            addCart,
            price: totalPrice,
            done: false,
            createdAt: new Date().toISOString()
        };
        
        bookings.push(newBooking);
        saveBookings(bookings);
        
        // Если были добавлены товары из корзины, очищаем корзину
        if (addCart && typeof clearCart === 'function') {
            clearCart();
        }
        
        // Показываем сообщение об успехе
        alert(`Запись успешно создана!\n\nМастер: ${barber}\nУслуга: ${service}\nДата: ${date}\nВремя: ${time}\nСумма: ${totalPrice.toLocaleString()} ₸`);
        
        // Перенаправляем на главную
        window.location.href = 'index.html';
    });
});

// Функция загрузки списка барберов
function loadBarbersList() {
    const barbers = getBarbers();
    const select = document.getElementById('barberSelect');
    
    // Очищаем select (кроме первого option)
    while (select.options.length > 1) {
        select.remove(1);
    }
    
    // Добавляем обычных барберов
    barbers.forEach(b => {
        const opt = document.createElement('option');
        opt.value = b.name;
        opt.textContent = `${b.name} (${b.specialty}) — Стаж: ${b.experience}`;
        select.appendChild(opt);
    });
    
    // Добавляем VIP-барберов
    const vipBarbers = [
        { name: 'Арнольд', specialty: 'VIP-мастер', experience: '15 лет' },
        { name: 'Джейсон', specialty: 'Fade-гуру', experience: '12 лет' },
        { name: 'Морган', specialty: 'Борода-бог', experience: '14 лет' },
        { name: 'Виктор', specialty: 'Бритьё опасной бритвой', experience: '18 лет' },
        { name: 'Стивен', specialty: 'Тримминг и дизайн', experience: '11 лет' }
    ];
    
    vipBarbers.forEach(b => {
        const opt = document.createElement('option');
        opt.value = b.name;
        opt.textContent = `👑 ${b.name} (${b.specialty}) — VIP, Стаж: ${b.experience}`;
        select.appendChild(opt);
    });
    
    // Если в URL есть параметр barber, выбираем его
    const urlParams = new URLSearchParams(window.location.search);
    const barberParam = urlParams.get('barber');
    if (barberParam) {
        const allBarbers = [...barbers, ...vipBarbers];
        const selected = allBarbers.find(b => b.id == barberParam || b.name === barberParam);
        if (selected) {
            select.value = selected.name;
        }
    }
    
    // Если в URL есть параметр service, выбираем его
    const serviceParam = urlParams.get('service');
    if (serviceParam) {
        const serviceSelect = document.getElementById('serviceSelect');
        const serviceMap = {
            'haircut': 'Мужская стрижка',
            'beard': 'Стрижка бороды',
            'complex': 'Комплекс',
            'shave': 'Королевское бритьё',
            'kids': 'Детская стрижка',
            'styling': 'Укладка',
            'color': 'Окрашивание волос',
            'gray': 'Камуфляж седины',
            'beardcolor': 'Тонирование бороды'
        };
        const serviceName = serviceMap[serviceParam];
        if (serviceName) {
            for (let i = 0; i < serviceSelect.options.length; i++) {
                if (serviceSelect.options[i].value === serviceName) {
                    serviceSelect.selectedIndex = i;
                    break;
                }
            }
        }
    }
    
    // Вызываем обновление цены после загрузки
    if (typeof updateTotalPrice === 'function') {
        setTimeout(updateTotalPrice, 50);
    }
}

// Экспортируем функцию updateTotalPrice в глобальную область
// (чтобы она была доступна из HTML, если нужно)
window.updateTotalPrice = function() {
    const serviceSelect = document.getElementById('serviceSelect');
    const barberSelect = document.getElementById('barberSelect');
    const homeVisitCheckbox = document.getElementById('homeVisit');
    const addCartCheckbox = document.getElementById('addCartToBooking');
    const totalPriceEl = document.getElementById('totalPrice');
    
    if (!serviceSelect || !barberSelect || !totalPriceEl) return;
    
    const selectedOption = serviceSelect.options[serviceSelect.selectedIndex];
    let price = parseInt(selectedOption.dataset.price) || 0;
    
    const selectedBarber = barberSelect.value;
    const vipBarbers = ['Арнольд', 'Джейсон', 'Морган', 'Виктор', 'Стивен'];
    if (vipBarbers.includes(selectedBarber)) {
        price = Math.round(price * 1.5);
    }
    
    if (homeVisitCheckbox && homeVisitCheckbox.checked) {
        price = Math.round(price * 1.3);
    }
    
    if (addCartCheckbox && addCartCheckbox.checked) {
        const cartTotal = typeof getCartTotal === 'function' ? getCartTotal() : 0;
        price += cartTotal;
    }
    
    totalPriceEl.textContent = price.toLocaleString() + ' ₸';
};