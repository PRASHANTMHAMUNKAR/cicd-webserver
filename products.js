// ===================================
// PACIFIC CLOUD TECH - PRODUCTS JS
// ===================================

// Product Data
const products = [
    // Storage
    { id: 1, name: 'Kingston 8GB DDR4 RAM', category: 'storage', price: 2499, emoji: '💾', description: 'High-performance DDR4 RAM for seamless multitasking' },
    { id: 2, name: 'Corsair 16GB DDR4 RAM', category: 'storage', price: 4999, emoji: '💾', description: 'Premium gaming RAM with RGB lighting' },
    { id: 3, name: 'Seagate 1TB HDD', category: 'storage', price: 3299, emoji: '💿', description: 'Reliable storage solution for your data' },
    { id: 4, name: 'WD 2TB HDD', category: 'storage', price: 5499, emoji: '💿', description: 'Large capacity hard drive for all your needs' },
    { id: 5, name: 'Samsung 500GB SSD', category: 'storage', price: 4799, emoji: '💽', description: 'Lightning-fast SSD for quick boot times' },
    { id: 6, name: 'Crucial 1TB SSD', category: 'storage', price: 8999, emoji: '💽', description: 'High-capacity SSD with excellent performance' },
    
    // Processors
    { id: 7, name: 'Intel Core i5 12th Gen', category: 'processor', price: 18999, emoji: '⚙️', description: 'Powerful processor for gaming and productivity' },
    { id: 8, name: 'AMD Ryzen 5 5600X', category: 'processor', price: 16999, emoji: '⚙️', description: 'Excellent multi-core performance' },
    { id: 9, name: 'Intel Core i7 12th Gen', category: 'processor', price: 32999, emoji: '⚙️', description: 'Premium processor for demanding tasks' },
    { id: 10, name: 'AMD Ryzen 7 5800X', category: 'processor', price: 28999, emoji: '⚙️', description: 'High-end processor for professionals' },
    
    // Peripherals
    { id: 11, name: 'Logitech Wireless Mouse', category: 'peripherals', price: 899, emoji: '🖱️', description: 'Ergonomic wireless mouse with precision tracking' },
    { id: 12, name: 'Razer Gaming Mouse', category: 'peripherals', price: 3999, emoji: '🖱️', description: 'Professional gaming mouse with RGB' },
    { id: 13, name: 'Mechanical Keyboard RGB', category: 'peripherals', price: 2999, emoji: '⌨️', description: 'Tactile mechanical switches for gamers' },
    { id: 14, name: 'Logitech Wireless Keyboard', category: 'peripherals', price: 1599, emoji: '⌨️', description: 'Quiet and comfortable typing experience' },
    { id: 15, name: 'Sony WH-1000XM4 Headphones', category: 'peripherals', price: 24999, emoji: '🎧', description: 'Industry-leading noise cancellation' },
    { id: 16, name: 'JBL Gaming Headset', category: 'peripherals', price: 2499, emoji: '🎧', description: 'Immersive gaming audio experience' },
    { id: 17, name: 'Logitech C920 Webcam', category: 'peripherals', price: 5999, emoji: '📹', description: 'Full HD 1080p video calling' },
    
    // Components
    { id: 18, name: 'ASUS Prime B550M Motherboard', category: 'components', price: 9999, emoji: '🔧', description: 'Feature-rich motherboard for AMD processors' },
    { id: 19, name: 'MSI Gaming Motherboard', category: 'components', price: 15999, emoji: '🔧', description: 'Premium gaming motherboard with RGB' },
    { id: 20, name: 'Gigabyte Z690 Motherboard', category: 'components', price: 22999, emoji: '🔧', description: 'High-end Intel motherboard' },
    { id: 21, name: 'Corsair 650W PSU', category: 'components', price: 5999, emoji: '🔌', description: '80+ Bronze certified power supply' },
    { id: 22, name: 'Cooler Master 750W PSU', category: 'components', price: 7999, emoji: '🔌', description: '80+ Gold modular power supply' },
    { id: 23, name: 'Cooler Master RGB Cabinet', category: 'components', price: 4999, emoji: '🖥️', description: 'Stylish cabinet with tempered glass' },
    { id: 24, name: 'NZXT H510 Cabinet', category: 'components', price: 6999, emoji: '🖥️', description: 'Minimalist design with excellent airflow' },
    { id: 25, name: 'Corsair 4000D Cabinet', category: 'components', price: 8999, emoji: '🖥️', description: 'Premium mid-tower case' },
    
    // Laptops
    { id: 26, name: 'Dell Inspiron 15', category: 'laptops', price: 45999, emoji: '💻', description: 'i5 11th Gen, 8GB RAM, 512GB SSD' },
    { id: 27, name: 'HP Pavilion Gaming', category: 'laptops', price: 65999, emoji: '💻', description: 'i5, GTX 1650, 8GB RAM, 512GB SSD' },
    { id: 28, name: 'Lenovo ThinkPad E14', category: 'laptops', price: 55999, emoji: '💻', description: 'Business laptop with great battery life' },
    { id: 29, name: 'ASUS VivoBook 15', category: 'laptops', price: 42999, emoji: '💻', description: 'Slim and lightweight everyday laptop' },
    { id: 30, name: 'Acer Aspire 5', category: 'laptops', price: 48999, emoji: '💻', description: 'Balanced performance for work and play' },
    
    // Accessories & Monitors
    { id: 31, name: 'LG 24" Full HD Monitor', category: 'accessories', price: 9999, emoji: '🖥️', description: 'IPS panel with vibrant colors' },
    { id: 32, name: 'Samsung 27" 4K Monitor', category: 'accessories', price: 24999, emoji: '🖥️', description: 'Ultra HD display for professionals' },
    { id: 33, name: 'Dell 27" Gaming Monitor', category: 'accessories', price: 19999, emoji: '🖥️', description: '144Hz refresh rate for smooth gaming' },
    { id: 34, name: 'HP LaserJet Printer', category: 'accessories', price: 8999, emoji: '🖨️', description: 'Fast and reliable printing solution' },
    { id: 35, name: 'Canon Pixma Printer', category: 'accessories', price: 5999, emoji: '🖨️', description: 'All-in-one inkjet printer' },
    { id: 36, name: 'Epson EcoTank Printer', category: 'accessories', price: 14999, emoji: '🖨️', description: 'Low-cost printing with refillable tanks' },
    { id: 37, name: 'Webcam 1080p HD', category: 'accessories', price: 2499, emoji: '📹', description: 'Crystal clear video for meetings' },
    { id: 38, name: 'USB Hub 7-Port', category: 'accessories', price: 899, emoji: '🔌', description: 'Expand your connectivity options' },
    { id: 39, name: 'External DVD Writer', category: 'accessories', price: 1499, emoji: '💿', description: 'Read and write CDs and DVDs' },
    { id: 40, name: 'USB Flash Drive 64GB', category: 'accessories', price: 799, emoji: '💾', description: 'Portable storage solution' },
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentFilter = 'all';

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Check for category in URL
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    
    if (category) {
        currentFilter = category;
        // Update active filter button
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.textContent.toLowerCase().includes(category)) {
                btn.classList.add('active');
            }
        });
        displayProducts(products.filter(p => p.category === category));
    } else {
        displayProducts(products);
    }
    
    updateCart();
});

// Display products
function displayProducts(productsToShow) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';
    
    if (productsToShow.length === 0) {
        grid.innerHTML = '<div style="text-align: center; grid-column: 1/-1; padding: 3rem; color: #666;">No products found matching your search.</div>';
        return;
    }
    
    productsToShow.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3>${product.name}</h3>
                <p style="color: #666; font-size: 0.9rem; margin-bottom: 1rem;">${product.description}</p>
                <div class="product-price">₹${product.price.toLocaleString()}</div>
                <button class="btn btn-primary btn-small btn-block" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Filter products
function filterProducts(category) {
    currentFilter = category;
    
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Clear search box
    document.getElementById('searchInput').value = '';
    
    if (category === 'all') {
        displayProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        displayProducts(filtered);
    }
}

// Search products
function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    let filtered = currentFilter === 'all' 
        ? products 
        : products.filter(p => p.category === currentFilter);
    
    if (searchTerm) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchTerm) ||
            p.description.toLowerCase().includes(searchTerm) ||
            p.category.toLowerCase().includes(searchTerm)
        );
    }
    
    displayProducts(filtered);
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCart();
    
    // Visual feedback
    const button = event.target;
    const originalText = button.textContent;
    button.textContent = 'Added! ✓';
    button.style.background = '#28a745';
    
    setTimeout(() => {
        button.textContent = originalText;
        button.style.background = '';
    }, 1500);
}

// Update cart display
function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
        cartTotal.textContent = '0';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div>₹${item.price.toLocaleString()} × ${item.quantity} = ₹${(item.price * item.quantity).toLocaleString()}</div>
            </div>
            <div class="cart-item-controls">
                <div class="quantity-control">
                    <button class="quantity-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span style="min-width: 30px; text-align: center;">${item.quantity}</span>
                    <button class="quantity-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toLocaleString();
}

// Change quantity
function changeQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCart();
        }
    }
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCart();
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Open cart modal
function openCart() {
    document.getElementById('cartModal').style.display = 'block';
}

// Close cart modal
function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemsList = cart.map(item => `${item.name} (${item.quantity}x)`).join('\n');
    
    alert(`Thank you for your order!\n\nOrder Summary:\n${itemsList}\n\nTotal: ₹${total.toLocaleString()}\n\nWe will contact you shortly at:\ninfo@pacificcloudtech.info\n+91 XXXXXXXXXX`);
    
    cart = [];
    saveCart();
    updateCart();
    closeCart();
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('cartModal');
    if (event.target == modal) {
        closeCart();
    }
}

// Mobile menu toggle
function toggleMobileMenu() {
    const nav = document.querySelector('nav');
    nav.classList.toggle('active');
}