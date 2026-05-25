// 1. تشغيل مكتبة الأنيميشن
AOS.init({
    duration: 1000, 
    once: true      
});

// 2. كود السلة
let cart = []; 

function addToCart(productName, productPrice) {
    cart.push({ name: productName, price: productPrice });
    updateCartUI();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    const cartItemsContainer = document.getElementById('cart-items');
    const totalElement = document.getElementById('total-price');
    const cartCountElement = document.getElementById('cart-count');
    
    let total = 0;
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>السلة فارغة حالياً...</p>';
        cartCountElement.innerText = 0;
        totalElement.innerText = 0;
    } else {
        cart.forEach((item, index) => {
            total += item.price;
            cartItemsContainer.innerHTML += `
                <div class="cart-item">
                    <div class="item-info">
                        <span>${item.name}</span>
                        <span class="item-price">${item.price} ج.م</span>
                    </div>
                    <button class="btn-remove" onclick="removeFromCart(${index})">حذف 🗑️</button>
                </div>
            `;
        });
        cartCountElement.innerText = cart.length;
        totalElement.innerText = total;
    }
}

function toggleCart() {
    const modal = document.getElementById('cart-modal');
    if (modal.style.display === "flex") {
        modal.style.display = "none";
    } else {
        modal.style.display = "flex";
    }
}

// 3. كود الفلترة (الميزة الإضافية)
function filterProducts(category) {
    const products = document.querySelectorAll('.product-card');
    const buttons = document.querySelectorAll('.filter-btn');

    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    products.forEach(product => {
        const productCategory = product.getAttribute('data-category');
        if (category === 'all' || productCategory === category) {
            product.style.display = 'block'; 
            product.setAttribute('data-aos', 'fade-up');
        } else {
            product.style.display = 'none'; 
        }
    });
}