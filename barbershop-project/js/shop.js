document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    
    const searchInput = document.getElementById('productSearch');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            filterProducts(this.value);
        });
    }
    
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filterByCategory(this.dataset.category);
        });
    });
});

const products = [
    { 
        id: 1, name: 'Pomade Strong Hold', price: 6000, 
        image: 'https://medias.watsons.com.ph/publishing/WTCPH-50020242-back-zoom.jpg?version=1721927888', 
        category: 'hair',
        description: 'Профессиональная помада сильной фиксации. Обеспечивает матовый финиш и держит укладку до 12 часов.'
    },
    { 
        id: 2, name: 'Matte Wax', price: 5000, 
        image: 'https://www.hobikozmetik.com/wp-content/uploads/2021/05/Matte-wax.jpg.webp', 
        category: 'hair',
        description: 'Матовый воск для волос с гибкой фиксацией. Позволяет менять укладку в течение дня, не склеивает волосы.'
    },
    { 
        id: 3, name: 'Premium Shampoo', price: 4000, 
        image: 'https://sakura.lv/wp-content/uploads/2023/12/7407-5-shiseido-tsubaki-premium-ex-intensity-repair-shampoo-and-conditioner-set-4.jpg', 
        category: 'hair',
        description: 'Ежедневный шампунь с экстрактом мяты и чайного дерева. Мягко очищает кожу головы, устраняет перхоть.'
    },
    { 
        id: 4, name: 'Hair Spray', price: 3500, 
        image: 'https://i5.walmartimages.com/asr/31dae7a1-e287-490a-91ff-53ee2702dbf4.b2f071c241e1dc4e518a4b8f772597c2.jpeg', 
        category: 'hair',
        description: 'Лак для волос экстрасильной фиксации. Невидимый, быстро сохнет, не оставляет белого налёта.'
    },
    { 
        id: 5, name: 'Clay Modeling', price: 5500, 
        image: 'https://s3.letoilegulf.com/oasis-product-prod/prod_assets/Foto_Yekom/CLOR10963.jpg', 
        category: 'hair',
        description: 'Моделирующая глина на основе натуральной каолиновой глины. Создаёт матовую текстуру и сильную фиксацию.'
    },
    { 
        id: 6, name: 'Sea Salt Spray', price: 3800, 
        image: 'https://jackthebarberformen.com/cdn/shop/files/SeaSaltSprayFOPwebsite_ddd82bd2-3042-42a3-9d2c-2861ca2af55f.png?v=1750809080', 
        category: 'hair',
        description: 'Спрей с морской солью для создания эффекта "пляжных волн". Придаёт естественную текстуру.'
    },
    { 
        id: 7, name: 'Beard Oil', price: 4500, 
        image: 'https://www.monamie.kz/upload/iblock/ca6/ca67ec8cc13d3aee40818a309357bf03.jpg', 
        category: 'beard',
        description: 'Натуральное масло для бороды с арганой и жожоба. Питает и смягчает волосы, устраняет зуд.'
    },
    { 
        id: 8, name: 'Beard Balm', price: 4200, 
        image: 'https://m.media-amazon.com/images/I/71IB72YOAKL.jpg', 
        category: 'beard',
        description: 'Бальзам для укладки и ухода за бородой. Содержит пчелиный воск и масло ши.'
    },
    { 
        id: 9, name: 'Beard Wash', price: 3500, 
        image: 'https://freshbeards.com/cdn/shop/products/BeardWashClassic.jpg?v=1630984705', 
        category: 'beard',
        description: 'Специальный шампунь для бороды с мягкой формулой. Бережно очищает волосы и кожу.'
    },
    { 
        id: 10, name: 'Beard Brush', price: 3000, 
        image: 'https://www.mobros.co.uk/cdn/shop/products/Beard-Brush-WB_1_800x.png?v=1649405542', 
        category: 'beard',
        description: 'Щётка для бороды из 100% натуральной щетины кабана. Мягко распутывает и массирует кожу.'
    },
    { 
        id: 11, name: 'Face Moisturizer', price: 4800, 
        image: 'https://getrockwell.com/cdn/shop/products/RR-CREAM-B_2-min.jpg?v=1563294886&width=1445', 
        category: 'care',
        description: 'Увлажняющий крем для лица с SPF15. Лёгкая текстура, содержит гиалуроновую кислоту и витамин Е.'
    },
    { 
        id: 12, name: 'Shaving Cream', price: 3200, 
        image: 'https://pacificshaving.com/cdn/shop/files/Natural-Shaving-Cream-Pacific-Shaving-Company-16.jpg?v=1770846641&width=1946', 
        category: 'care',
        description: 'Классический крем для бритья с сандаловым деревом. Создаёт густую пену и защищает кожу.'
    },
    { 
        id: 13, name: 'Aftershave Balm', price: 3800, 
        image: 'https://pcdn.goldapple.ru/p/p/19000109681/web/696d674d61696e5064708ddc3bb0fe17a1a.jpg', 
        category: 'care',
        description: 'Успокаивающий бальзам после бритья без спирта. Снимает раздражение и увлажняет кожу.'
    },
    { 
        id: 14, name: 'Safety Razor', price: 12000, 
        image: 'https://www.gosupps.com/media/catalog/product/cache/25/small_image/1500x1650/9df78eab33525d08d6e5fb8d27136e95/6/1/61gwBc43CGL.jpg', 
        category: 'accessories',
        description: 'Классический Т-образный станок из нержавеющей стали. Тяжёлая рукоятка, идеальный баланс.'
    },
    { 
        id: 15, name: 'Barber Scissors', price: 15000, 
        image: 'https://www.dalbarber.com/wp-content/uploads/2022/07/339297422_6600373839981988_4095857913321523659_n.jpg', 
        category: 'accessories',
        description: 'Профессиональные парикмахерские ножницы из японской стали. Длина лезвия 6.0 дюймов.'
    }
];

let currentCategory = 'all';
let currentSearchQuery = '';

function loadProducts() {
    const container = document.getElementById('productsGrid');
    if (!container) return;
    
    let filtered = products;
    if (currentCategory !== 'all') filtered = filtered.filter(p => p.category === currentCategory);
    if (currentSearchQuery) filtered = filtered.filter(p => p.name.toLowerCase().includes(currentSearchQuery.toLowerCase()) || p.description.toLowerCase().includes(currentSearchQuery.toLowerCase()));
    
    if (filtered.length === 0) {
        container.innerHTML = '<p style="text-align: center; grid-column: 1/-1; color: var(--text-secondary);">Товары не найдены</p>';
        return;
    }
    
    container.innerHTML = '';
    filtered.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card glass-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-card__img" onerror="this.style.display='none'">
            <h3>${product.name}</h3>
            <p class="product-card__desc">${product.description}</p>
            <p class="product-card__price">${product.price.toLocaleString()} ₸</p>
            <button class="btn btn--primary btn--small add-to-cart" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}" data-image="${product.image}">В корзину</button>
        `;
        container.appendChild(card);
    });
    document.querySelectorAll('.add-to-cart').forEach(btn => btn.addEventListener('click', function() {
        addToCart({ id: parseInt(this.dataset.id), name: this.dataset.name, price: parseInt(this.dataset.price), image: this.dataset.image });
    }));
}

function filterProducts(query) { currentSearchQuery = query; loadProducts(); }
function filterByCategory(category) { currentCategory = category; loadProducts(); }