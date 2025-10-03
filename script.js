// ===== Global State =====
let menuItems = [];
let filteredItems = [];
let cart = [];
let currentItem = null;
let selectedSize = null;
let selectedExtras = [];

// ===== Constants =====
const TAX_RATE = 0.05; // 5% tax
const DELIVERY_FEE = 49;
const FREE_DELIVERY_THRESHOLD = 500;
const COUPON_CODE = 'WELCOME10';
const COUPON_DISCOUNT = 0.1; // 10% discount

// ===== DOM Elements =====
const menuGrid = document.getElementById('menuGrid');
const searchInput = document.getElementById('searchInput');
const categoryBtns = document.querySelectorAll('.category-btn');
const vegFilter = document.getElementById('vegFilter');
const sortSelect = document.getElementById('sortSelect');
const resultsCount = document.getElementById('resultsCount');
const noResults = document.getElementById('noResults');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartCloseBtn = document.getElementById('cartCloseBtn');
const cartBody = document.getElementById('cartBody');
const checkoutBtn = document.getElementById('checkoutBtn');
const toast = document.getElementById('toast');

// Modal elements
const itemModal = document.getElementById('itemModal');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalIngredients = document.getElementById('modalIngredients');
const modalVegBadge = document.getElementById('modalVegBadge');
const modalSpicyBadge = document.getElementById('modalSpicyBadge');
const modalRating = document.getElementById('modalRating');
const sizeOptions = document.getElementById('sizeOptions');
const extrasOptions = document.getElementById('extrasOptions');
const quantityInput = document.getElementById('quantity');
const decreaseQtyBtn = document.getElementById('decreaseQty');
const increaseQtyBtn = document.getElementById('increaseQty');
const modalPrice = document.getElementById('modalPrice');
const addToCartBtn = document.getElementById('addToCartBtn');

// Cart elements
const couponInput = document.getElementById('couponInput');
const applyCouponBtn = document.getElementById('applyCouponBtn');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartDiscount = document.getElementById('cartDiscount');
const discountRow = document.getElementById('discountRow');
const cartTax = document.getElementById('cartTax');
const cartDelivery = document.getElementById('cartDelivery');
const cartTotal = document.getElementById('cartTotal');

// ===== Initialize App =====
async function init() {
    try {
        // Load menu data
        const response = await fetch('menu.json');
        menuItems = await response.json();
        filteredItems = [...menuItems];
        
        // Load cart from localStorage
        loadCart();
        
        // Render menu
        renderMenu();
        
        // Setup event listeners
        setupEventListeners();
        
        // Update cart UI
        updateCartUI();
    } catch (error) {
        console.error('Error loading menu:', error);
        showToast('Error loading menu. Please refresh the page.', 'error');
    }
}

// ===== Event Listeners =====
function setupEventListeners() {
    // Search with debounce
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            filterAndRenderMenu();
        }, 300);
    });

    // Category filters
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            filterAndRenderMenu();
        });
    });

    // Veg filter
    vegFilter.addEventListener('change', filterAndRenderMenu);

    // Sort
    sortSelect.addEventListener('change', filterAndRenderMenu);

    // Mobile menu
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Cart
    cartBtn.addEventListener('click', () => {
        cartSidebar.classList.add('active');
    });

    cartCloseBtn.addEventListener('click', () => {
        cartSidebar.classList.remove('active');
    });

    cartOverlay.addEventListener('click', () => {
        cartSidebar.classList.remove('active');
    });

    // Modal
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);

    // Keyboard accessibility for modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (itemModal.classList.contains('active')) {
                closeModal();
            }
            if (cartSidebar.classList.contains('active')) {
                cartSidebar.classList.remove('active');
            }
        }
    });

    // Quantity controls
    decreaseQtyBtn.addEventListener('click', () => {
        const currentQty = parseInt(quantityInput.value);
        if (currentQty > 1) {
            quantityInput.value = currentQty - 1;
            updateModalPrice();
        }
    });

    increaseQtyBtn.addEventListener('click', () => {
        const currentQty = parseInt(quantityInput.value);
        if (currentQty < 10) {
            quantityInput.value = currentQty + 1;
            updateModalPrice();
        }
    });

    // Add to cart
    addToCartBtn.addEventListener('click', addToCart);

    // Coupon
    applyCouponBtn.addEventListener('click', applyCoupon);

    // Checkout
    checkoutBtn.addEventListener('click', () => {
        if (cart.length > 0) {
            window.location.href = 'checkout.html';
        }
    });
}

// ===== Filter and Render Menu =====
function filterAndRenderMenu() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const activeCategory = document.querySelector('.category-btn.active').dataset.category;
    const vegOnly = vegFilter.checked;
    const sortBy = sortSelect.value;

    // Filter
    filteredItems = menuItems.filter(item => {
        // Search filter
        const matchesSearch = !searchTerm || 
            item.name.toLowerCase().includes(searchTerm) ||
            item.description.toLowerCase().includes(searchTerm) ||
            item.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
            item.ingredients.toLowerCase().includes(searchTerm);

        // Category filter
        const matchesCategory = activeCategory === 'All' || item.category === activeCategory;

        // Veg filter
        const matchesVeg = !vegOnly || item.tags.includes('vegetarian');

        return matchesSearch && matchesCategory && matchesVeg;
    });

    // Sort
    switch (sortBy) {
        case 'price-low':
            filteredItems.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredItems.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filteredItems.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'rating':
            filteredItems.sort((a, b) => b.rating - a.rating);
            break;
    }

    renderMenu();
}

// ===== Render Menu =====
function renderMenu() {
    menuGrid.innerHTML = '';

    if (filteredItems.length === 0) {
        noResults.style.display = 'block';
        resultsCount.textContent = 'No items found';
        return;
    }

    noResults.style.display = 'none';
    resultsCount.textContent = `Showing ${filteredItems.length} item${filteredItems.length !== 1 ? 's' : ''}`;

    filteredItems.forEach(item => {
        const card = createMenuCard(item);
        menuGrid.appendChild(card);
    });

    // Lazy load images
    lazyLoadImages();
}

// ===== Create Menu Card =====
function createMenuCard(item) {
    const card = document.createElement('div');
    card.className = 'menu-card';
    card.setAttribute('role', 'listitem');
    card.onclick = () => openModal(item);

    const isVeg = item.tags.includes('vegetarian');
    const vegBadge = isVeg ? '<span class="badge veg-badge">🌱 Veg</span>' : '<span class="badge non-veg-badge">🍖 Non-Veg</span>';
    const spicyBadge = item.spicy ? '<span class="badge spicy-badge">🌶️ Spicy</span>' : '';

    card.innerHTML = `
        <img 
            class="menu-card-image" 
            data-src="${item.image}" 
            alt="${item.name}"
            loading="lazy"
        >
        <div class="menu-card-badges">
            ${vegBadge}
            ${spicyBadge}
            <span class="badge rating-badge">⭐ ${item.rating}</span>
        </div>
        <div class="menu-card-content">
            <h3 class="menu-card-title">${item.name}</h3>
            <p class="menu-card-description">${item.description}</p>
            <div class="menu-card-tags">
                ${item.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
            <div class="menu-card-footer">
                <span class="menu-card-price">₹${item.price}</span>
                <button class="view-details-btn" aria-label="View details for ${item.name}">View Details</button>
            </div>
        </div>
    `;

    return card;
}

// ===== Lazy Load Images =====
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// ===== Modal Functions =====
function openModal(item) {
    currentItem = item;
    selectedExtras = [];
    quantityInput.value = 1;

    // Set modal content
    modalImage.src = item.image;
    modalImage.alt = item.name;
    modalTitle.textContent = item.name;
    modalDescription.textContent = item.description;
    modalIngredients.textContent = item.ingredients;
    modalRating.textContent = `⭐ ${item.rating}`;

    // Show/hide badges
    const isVeg = item.tags.includes('vegetarian');
    modalVegBadge.style.display = isVeg ? 'block' : 'none';
    modalVegBadge.textContent = isVeg ? '🌱 Veg' : '🍖 Non-Veg';
    modalSpicyBadge.style.display = item.spicy ? 'block' : 'none';

    // Render sizes
    renderSizes(item.sizes);

    // Render extras
    renderExtras(item.extras);

    // Update price
    updateModalPrice();

    // Show modal
    itemModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    itemModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    currentItem = null;
    selectedSize = null;
    selectedExtras = [];
}

function renderSizes(sizes) {
    sizeOptions.innerHTML = '';
    const sizeKeys = Object.keys(sizes);

    if (sizeKeys.length === 1) {
        selectedSize = sizeKeys[0];
        document.getElementById('sizeSelection').style.display = 'none';
        return;
    }

    document.getElementById('sizeSelection').style.display = 'block';
    selectedSize = sizeKeys[0]; // Default to first size

    sizeKeys.forEach((size, index) => {
        const btn = document.createElement('button');
        btn.className = `size-btn ${index === 0 ? 'active' : ''}`;
        btn.textContent = `${size} - ₹${sizes[size]}`;
        btn.onclick = () => {
            document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedSize = size;
            updateModalPrice();
        };
        sizeOptions.appendChild(btn);
    });
}

function renderExtras(extras) {
    extrasOptions.innerHTML = '';

    if (!extras || extras.length === 0) {
        document.getElementById('extrasSelection').style.display = 'none';
        return;
    }

    document.getElementById('extrasSelection').style.display = 'block';

    extras.forEach((extra, index) => {
        const label = document.createElement('label');
        label.className = 'extra-checkbox';
        label.innerHTML = `
            <input type="checkbox" id="extra-${index}" value="${extra.price}">
            <div class="extra-info">
                <span>${extra.name}</span>
                <span>${extra.price > 0 ? `+₹${extra.price}` : 'Free'}</span>
            </div>
        `;

        const checkbox = label.querySelector('input');
        checkbox.addEventListener('change', (e) => {
            if (e.target.checked) {
                selectedExtras.push({ name: extra.name, price: extra.price });
            } else {
                selectedExtras = selectedExtras.filter(ex => ex.name !== extra.name);
            }
            updateModalPrice();
        });

        extrasOptions.appendChild(label);
    });
}

function updateModalPrice() {
    if (!currentItem) return;

    const basePrice = currentItem.sizes[selectedSize];
    const extrasPrice = selectedExtras.reduce((sum, extra) => sum + extra.price, 0);
    const quantity = parseInt(quantityInput.value);
    const totalPrice = (basePrice + extrasPrice) * quantity;

    modalPrice.textContent = `₹${totalPrice}`;
}

// ===== Cart Functions =====
function addToCart() {
    if (!currentItem) return;

    const basePrice = currentItem.sizes[selectedSize];
    const extrasPrice = selectedExtras.reduce((sum, extra) => sum + extra.price, 0);
    const quantity = parseInt(quantityInput.value);
    const totalPrice = basePrice + extrasPrice;

    const cartItem = {
        id: currentItem.id,
        name: currentItem.name,
        image: currentItem.image,
        size: selectedSize,
        extras: [...selectedExtras],
        price: totalPrice,
        quantity: quantity
    };

    // Check if item already exists in cart
    const existingItemIndex = cart.findIndex(item => 
        item.id === cartItem.id && 
        item.size === cartItem.size && 
        JSON.stringify(item.extras) === JSON.stringify(cartItem.extras)
    );

    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity += quantity;
    } else {
        cart.push(cartItem);
    }

    saveCart();
    updateCartUI();
    closeModal();
    showToast(`${currentItem.name} added to cart!`);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartUI();
    showToast('Item removed from cart');
}

function updateCartQuantity(index, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(index);
        return;
    }
    cart[index].quantity = newQuantity;
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('restaurantCart', JSON.stringify(cart));
}

function loadCart() {
    const savedCart = localStorage.getItem('restaurantCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

function updateCartUI() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Render cart items
    if (cart.length === 0) {
        cartBody.innerHTML = `
            <div class="empty-cart">
                <svg class="empty-cart-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                </svg>
                <h3>Your cart is empty</h3>
                <p>Start adding some delicious items!</p>
                <button class="browse-menu-btn" onclick="cartSidebar.classList.remove('active')">Browse Menu</button>
            </div>
        `;
        checkoutBtn.disabled = true;
    } else {
        cartBody.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-meta">
                        ${item.size !== 'Regular' ? `Size: ${item.size}` : ''}
                        ${item.extras.length > 0 ? `<br>Extras: ${item.extras.map(e => e.name).join(', ')}` : ''}
                    </div>
                    <div class="cart-item-controls">
                        <div class="cart-item-qty">
                            <button class="cart-qty-btn" onclick="updateCartQuantity(${index}, ${item.quantity - 1})" aria-label="Decrease quantity">-</button>
                            <span>${item.quantity}</span>
                            <button class="cart-qty-btn" onclick="updateCartQuantity(${index}, ${item.quantity + 1})" aria-label="Increase quantity">+</button>
                        </div>
                        <div class="cart-item-price">₹${(item.price * item.quantity).toFixed(2)}</div>
                    </div>
                    <button class="remove-item-btn" onclick="removeFromCart(${index})">Remove</button>
                </div>
            </div>
        `).join('');
        checkoutBtn.disabled = false;
    }

    // Update cart summary
    updateCartSummary();
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Check for applied coupon
    const appliedCoupon = localStorage.getItem('appliedCoupon');
    const discount = appliedCoupon === COUPON_CODE ? subtotal * COUPON_DISCOUNT : 0;
    
    const tax = (subtotal - discount) * TAX_RATE;
    const delivery = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    const total = subtotal - discount + tax + delivery;

    cartSubtotal.textContent = `₹${subtotal.toFixed(2)}`;
    cartTax.textContent = `₹${tax.toFixed(2)}`;
    cartDelivery.textContent = delivery === 0 ? 'Free' : `₹${delivery.toFixed(2)}`;
    cartTotal.textContent = `₹${total.toFixed(2)}`;

    if (discount > 0) {
        discountRow.style.display = 'flex';
        cartDiscount.textContent = `-₹${discount.toFixed(2)}`;
    } else {
        discountRow.style.display = 'none';
    }

    // Save cart summary to localStorage for checkout page
    localStorage.setItem('cartSummary', JSON.stringify({
        subtotal,
        discount,
        tax,
        delivery,
        total
    }));
}

function applyCoupon() {
    const code = couponInput.value.trim().toUpperCase();
    
    if (code === COUPON_CODE) {
        localStorage.setItem('appliedCoupon', code);
        updateCartSummary();
        showToast('Coupon applied successfully! 10% off');
        couponInput.value = '';
    } else {
        showToast('Invalid coupon code', 'error');
    }
}

// ===== Toast Notification =====
function showToast(message, type = 'success') {
    toast.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ===== Initialize on page load =====
document.addEventListener('DOMContentLoaded', init);
