// ===== Global State =====
let cart = [];
let cartSummary = {};

// ===== DOM Elements =====
const checkoutForm = document.getElementById('checkoutForm');
const orderItems = document.getElementById('orderItems');
const summarySubtotal = document.getElementById('summarySubtotal');
const summaryDiscount = document.getElementById('summaryDiscount');
const summaryDiscountRow = document.getElementById('summaryDiscountRow');
const summaryTax = document.getElementById('summaryTax');
const summaryDelivery = document.getElementById('summaryDelivery');
const summaryTotal = document.getElementById('summaryTotal');
const placeOrderBtn = document.getElementById('placeOrderBtn');
const toast = document.getElementById('toast');

// Payment method elements
const paymentMethods = document.querySelectorAll('.payment-method');
const cardDetails = document.getElementById('cardDetails');
const upiDetails = document.getElementById('upiDetails');

// Form inputs
const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const address = document.getElementById('address');
const city = document.getElementById('city');
const pincode = document.getElementById('pincode');
const cardNumber = document.getElementById('cardNumber');
const cardExpiry = document.getElementById('cardExpiry');
const cardCVV = document.getElementById('cardCVV');
const upiId = document.getElementById('upiId');

// ===== Initialize =====
function init() {
    loadCart();
    loadCartSummary();
    renderOrderSummary();
    setupEventListeners();
    
    // Check if cart is empty
    if (cart.length === 0) {
        showToast('Your cart is empty!', 'error');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }
}

// ===== Event Listeners =====
function setupEventListeners() {
    // Payment method selection
    paymentMethods.forEach(method => {
        method.addEventListener('click', function() {
            const methodType = this.dataset.method;
            const radio = this.querySelector('input[type="radio"]');
            radio.checked = true;
            
            // Update UI
            paymentMethods.forEach(m => m.classList.remove('selected'));
            this.classList.add('selected');
            
            // Show/hide payment details
            cardDetails.classList.remove('show');
            upiDetails.classList.remove('show');
            
            if (methodType === 'card') {
                cardDetails.classList.add('show');
            } else if (methodType === 'upi') {
                upiDetails.classList.add('show');
            }
        });
    });

    // Set default payment method
    document.querySelector('.payment-method[data-method="card"]').classList.add('selected');
    cardDetails.classList.add('show');

    // Card number formatting
    cardNumber.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\s/g, '');
        let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
        e.target.value = formattedValue;
    });

    // Card expiry formatting
    cardExpiry.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 2) {
            value = value.slice(0, 2) + '/' + value.slice(2, 4);
        }
        e.target.value = value;
    });

    // CVV - numbers only
    cardCVV.addEventListener('input', function(e) {
        e.target.value = e.target.value.replace(/\D/g, '');
    });

    // Phone - numbers only
    phone.addEventListener('input', function(e) {
        e.target.value = e.target.value.replace(/\D/g, '');
    });

    // Pincode - numbers only
    pincode.addEventListener('input', function(e) {
        e.target.value = e.target.value.replace(/\D/g, '');
    });

    // Form submission
    checkoutForm.addEventListener('submit', handleSubmit);
}

// ===== Load Cart Data =====
function loadCart() {
    const savedCart = localStorage.getItem('restaurantCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

function loadCartSummary() {
    const savedSummary = localStorage.getItem('cartSummary');
    if (savedSummary) {
        cartSummary = JSON.parse(savedSummary);
    }
}

// ===== Render Order Summary =====
function renderOrderSummary() {
    // Render order items
    orderItems.innerHTML = cart.map(item => `
        <div class="order-item">
            <img src="${item.image}" alt="${item.name}" class="order-item-image">
            <div class="order-item-details">
                <div class="order-item-name">${item.name}</div>
                <div class="order-item-meta">
                    Qty: ${item.quantity} ${item.size !== 'Regular' ? `• Size: ${item.size}` : ''}
                    ${item.extras.length > 0 ? `<br>Extras: ${item.extras.map(e => e.name).join(', ')}` : ''}
                </div>
            </div>
            <div class="order-item-price">₹${(item.price * item.quantity).toFixed(2)}</div>
        </div>
    `).join('');

    // Render summary totals
    summarySubtotal.textContent = `₹${cartSummary.subtotal.toFixed(2)}`;
    summaryTax.textContent = `₹${cartSummary.tax.toFixed(2)}`;
    summaryDelivery.textContent = cartSummary.delivery === 0 ? 'Free' : `₹${cartSummary.delivery.toFixed(2)}`;
    summaryTotal.textContent = `₹${cartSummary.total.toFixed(2)}`;

    if (cartSummary.discount > 0) {
        summaryDiscountRow.style.display = 'flex';
        summaryDiscount.textContent = `-₹${cartSummary.discount.toFixed(2)}`;
    }
}

// ===== Form Validation =====
function validateField(field, errorElement, validationFn, errorMessage) {
    const value = field.value.trim();
    const isValid = validationFn(value);
    
    if (!isValid) {
        field.classList.add('error');
        errorElement.textContent = errorMessage;
        errorElement.classList.add('show');
        return false;
    } else {
        field.classList.remove('error');
        errorElement.classList.remove('show');
        return true;
    }
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    return /^[0-9]{10}$/.test(phone);
}

function validatePincode(pincode) {
    return /^[0-9]{6}$/.test(pincode);
}

function validateCardNumber(cardNumber) {
    const cleaned = cardNumber.replace(/\s/g, '');
    return /^[0-9]{16}$/.test(cleaned);
}

function validateCardExpiry(expiry) {
    if (!/^[0-9]{2}\/[0-9]{2}$/.test(expiry)) return false;
    
    const [month, year] = expiry.split('/').map(Number);
    if (month < 1 || month > 12) return false;
    
    const currentYear = new Date().getFullYear() % 100;
    const currentMonth = new Date().getMonth() + 1;
    
    if (year < currentYear || (year === currentYear && month < currentMonth)) {
        return false;
    }
    
    return true;
}

function validateCardCVV(cvv) {
    return /^[0-9]{3}$/.test(cvv);
}

function validateUPI(upiId) {
    return /^[a-zA-Z0-9._-]+@[a-zA-Z0-9]+$/.test(upiId);
}

function validateForm() {
    let isValid = true;

    // Personal Information
    isValid &= validateField(
        firstName,
        document.getElementById('firstNameError'),
        (val) => val.length > 0,
        'Please enter your first name'
    );

    isValid &= validateField(
        lastName,
        document.getElementById('lastNameError'),
        (val) => val.length > 0,
        'Please enter your last name'
    );

    isValid &= validateField(
        email,
        document.getElementById('emailError'),
        validateEmail,
        'Please enter a valid email address'
    );

    isValid &= validateField(
        phone,
        document.getElementById('phoneError'),
        validatePhone,
        'Please enter a valid 10-digit phone number'
    );

    // Delivery Address
    isValid &= validateField(
        address,
        document.getElementById('addressError'),
        (val) => val.length > 0,
        'Please enter your address'
    );

    isValid &= validateField(
        city,
        document.getElementById('cityError'),
        (val) => val.length > 0,
        'Please enter your city'
    );

    isValid &= validateField(
        pincode,
        document.getElementById('pincodeError'),
        validatePincode,
        'Please enter a valid 6-digit pincode'
    );

    // Payment Method Validation
    const selectedPayment = document.querySelector('input[name="paymentMethod"]:checked').value;

    if (selectedPayment === 'card') {
        isValid &= validateField(
            cardNumber,
            document.getElementById('cardNumberError'),
            validateCardNumber,
            'Please enter a valid 16-digit card number'
        );

        isValid &= validateField(
            cardExpiry,
            document.getElementById('cardExpiryError'),
            validateCardExpiry,
            'Please enter a valid expiry date (MM/YY)'
        );

        isValid &= validateField(
            cardCVV,
            document.getElementById('cardCVVError'),
            validateCardCVV,
            'Please enter a valid 3-digit CVV'
        );
    } else if (selectedPayment === 'upi') {
        isValid &= validateField(
            upiId,
            document.getElementById('upiIdError'),
            validateUPI,
            'Please enter a valid UPI ID (e.g., name@upi)'
        );
    }

    return isValid;
}

// ===== Handle Form Submission =====
async function handleSubmit(e) {
    e.preventDefault();

    if (!validateForm()) {
        showToast('Please fill in all required fields correctly', 'error');
        return;
    }

    // Disable submit button
    placeOrderBtn.disabled = true;
    placeOrderBtn.textContent = 'Processing...';

    // Simulate order processing
    setTimeout(() => {
        processOrder();
    }, 1500);
}

function processOrder() {
    // Generate order ID
    const orderId = 'ORD' + Date.now();
    
    // Get form data
    const formData = {
        orderId: orderId,
        customer: {
            firstName: firstName.value.trim(),
            lastName: lastName.value.trim(),
            email: email.value.trim(),
            phone: phone.value.trim()
        },
        delivery: {
            address: address.value.trim(),
            city: city.value.trim(),
            pincode: pincode.value.trim(),
            notes: document.getElementById('notes').value.trim()
        },
        payment: {
            method: document.querySelector('input[name="paymentMethod"]:checked').value
        },
        items: cart,
        summary: cartSummary,
        orderDate: new Date().toISOString(),
        status: 'confirmed',
        estimatedDelivery: getEstimatedDeliveryTime()
    };

    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(formData);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Clear cart
    localStorage.removeItem('restaurantCart');
    localStorage.removeItem('cartSummary');
    localStorage.removeItem('appliedCoupon');

    // Redirect to success page
    localStorage.setItem('currentOrder', JSON.stringify(formData));
    window.location.href = 'order-success.html';
}

function getEstimatedDeliveryTime() {
    const now = new Date();
    now.setMinutes(now.getMinutes() + 30 + Math.floor(Math.random() * 15)); // 30-45 minutes
    return now.toISOString();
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
