# 🍽️ GourmetEats - Restaurant Menu Website

A complete, production-ready restaurant menu website built with **pure HTML, CSS, and vanilla JavaScript**. No frameworks, no dependencies - just clean, modern web development.

![Restaurant Menu](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## ✨ Features

### 🏠 Menu Page
- **Category Filters**: Browse by Starters, Mains, Desserts, and Drinks
- **Smart Search**: Real-time search with debounce across name, description, tags, and ingredients
- **Advanced Filtering**: 
  - Vegetarian-only filter
  - Sort by price (low to high, high to low), name, or rating
- **Responsive Grid Layout**: Beautiful card-based design that adapts to all screen sizes
- **Lazy Loading Images**: Optimized image loading with placeholder animations
- **Accessibility**: WCAG compliant with semantic HTML and ARIA labels

### 🔍 Item Detail Modal
- **Dynamic Pricing**: Real-time price calculation based on:
  - Size selection (Small/Medium/Large)
  - Add-on extras (checkboxes)
  - Quantity selector
- **Full Item Details**: 
  - High-quality images
  - Complete description and ingredients
  - Veg/Non-veg indicators
  - Spicy level badges
  - Rating display
- **Keyboard Accessible**: ESC to close, fully navigable

### 🛒 Shopping Cart
- **Persistent Storage**: Cart saved in localStorage (survives page refresh)
- **Cart Management**:
  - Add/remove items
  - Update quantities
  - View item details (size, extras)
- **Coupon System**: Apply discount codes (e.g., `WELCOME10` for 10% off)
- **Smart Calculations**:
  - Subtotal
  - Discount (if coupon applied)
  - Tax (5%)
  - Delivery fee (₹49, free for orders ≥ ₹500)
  - Grand total
- **Side Panel UI**: Smooth slide-in cart drawer

### 💳 Checkout & Payment
- **Form Validation**: Client-side validation for all fields
  - Name, email, phone (10-digit pattern)
  - Complete delivery address with pincode (6-digit)
  - Payment method selection
- **Multiple Payment Options**:
  - Credit/Debit Card (with card number, expiry, CVV validation)
  - UPI (UPI ID validation)
  - Cash on Delivery
- **Order Confirmation**: 
  - Unique order ID generation
  - Order summary with estimated delivery time
  - Printable receipt
  - Order saved in localStorage

### 🎨 UI/UX Features
- **Modern Design**: Clean, professional interface with smooth animations
- **Toast Notifications**: User feedback for all actions
- **Responsive**: Mobile-first design with tablet and desktop breakpoints
- **Smooth Transitions**: CSS animations for hover states, modals, and interactions
- **Loading States**: Skeleton screens and loading indicators

## 📁 Project Structure

```
restaurent/
├── index.html              # Main menu page
├── checkout.html           # Checkout form page
├── order-success.html      # Order confirmation page
├── style.css               # All styles (responsive, animations)
├── script.js               # Main menu functionality
├── checkout.js             # Checkout form logic
├── menu.json               # Menu data (25 items)
└── README.md               # This file
```

## 🚀 Quick Start

### Option 1: Direct File Opening (Simplest)
1. Download/clone this repository
2. Open `index.html` in your web browser
3. Start browsing and ordering!

### Option 2: Using Live Server (Recommended for Development)
1. Install [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

### Option 3: Using Python HTTP Server
```bash
# Navigate to project directory
cd restaurent

# Python 3
python -m http.server 8000

# Open browser to http://localhost:8000
```

### Option 4: Using Node.js HTTP Server
```bash
# Install http-server globally
npm install -g http-server

# Navigate to project directory
cd restaurent

# Start server
http-server -p 8000

# Open browser to http://localhost:8000
```

## 📋 How to Use

### For Customers:

1. **Browse Menu**
   - View all menu items on the home page
   - Use category tabs to filter by type
   - Search for specific dishes
   - Toggle vegetarian filter
   - Sort items by price, name, or rating

2. **View Item Details**
   - Click any menu card to open detailed view
   - Select size (if available)
   - Add extras/add-ons
   - Choose quantity
   - Click "Add to Cart"

3. **Manage Cart**
   - Click cart icon in header
   - Update quantities or remove items
   - Apply coupon code (try `WELCOME10`)
   - View live total calculation
   - Click "Proceed to Checkout"

4. **Complete Order**
   - Fill in personal information
   - Enter delivery address
   - Select payment method
   - Submit order
   - View order confirmation with order ID

### For Developers:

#### Customizing Menu Items
Edit `menu.json` to add/modify menu items:

```json
{
  "id": 26,
  "name": "Your Dish Name",
  "category": "Mains",
  "description": "Delicious description",
  "ingredients": "List of ingredients",
  "price": 299,
  "sizes": {"Regular": 299, "Large": 399},
  "tags": ["vegetarian", "popular"],
  "rating": 4.5,
  "spicy": false,
  "image": "https://source.unsplash.com/400x300/?food",
  "extras": [
    {"name": "Extra Topping", "price": 50}
  ]
}
```

#### Changing Tax Rate
In `script.js`, line 7:
```javascript
const TAX_RATE = 0.05; // Change to desired rate (0.05 = 5%)
```

#### Changing Delivery Fee
In `script.js`, lines 8-9:
```javascript
const DELIVERY_FEE = 49; // Change delivery charge
const FREE_DELIVERY_THRESHOLD = 500; // Free delivery minimum
```

#### Adding New Coupon Codes
In `script.js`, lines 10-11:
```javascript
const COUPON_CODE = 'WELCOME10'; // Coupon code
const COUPON_DISCOUNT = 0.1; // Discount rate (0.1 = 10%)
```

For multiple coupons, modify the `applyCoupon()` function around line 430.

#### Customizing Colors
In `style.css`, lines 10-20 (CSS variables):
```css
:root {
    --primary-color: #16a34a;  /* Main brand color */
    --primary-dark: #15803d;   /* Darker shade */
    --primary-light: #22c55e;  /* Lighter shade */
    /* ... more colors */
}
```

## 🧪 Testing Checklist

### Manual Acceptance Tests

#### ✅ Menu & Search
- [ ] All 25 menu items display correctly
- [ ] Category filters work (All, Starters, Mains, Desserts, Drinks)
- [ ] Search filters items by name, description, tags
- [ ] Vegetarian filter shows only veg items
- [ ] Sort by price (low/high) works correctly
- [ ] Sort by name (A-Z) works correctly
- [ ] Sort by rating works correctly
- [ ] Images load with lazy loading
- [ ] Responsive on mobile, tablet, desktop

#### ✅ Item Modal
- [ ] Modal opens when clicking menu card
- [ ] All item details display correctly
- [ ] Size selection updates price
- [ ] Extras selection updates price
- [ ] Quantity selector works (1-10)
- [ ] Total price calculates correctly
- [ ] "Add to Cart" adds item successfully
- [ ] Modal closes with X button or ESC key

#### ✅ Shopping Cart
- [ ] Cart icon shows correct item count
- [ ] Cart sidebar opens/closes smoothly
- [ ] Cart items display with correct details
- [ ] Quantity update works
- [ ] Remove item works
- [ ] Subtotal calculates correctly
- [ ] Tax (5%) calculates correctly
- [ ] Delivery fee shows (₹49 or Free)
- [ ] Coupon `WELCOME10` applies 10% discount
- [ ] Invalid coupon shows error
- [ ] Cart persists after page refresh
- [ ] Empty cart shows appropriate message

#### ✅ Checkout
- [ ] Checkout page loads with cart summary
- [ ] All form fields validate correctly:
  - [ ] Name fields (required)
  - [ ] Email (valid format)
  - [ ] Phone (10 digits)
  - [ ] Address fields (required)
  - [ ] Pincode (6 digits)
- [ ] Payment method selection works
- [ ] Card payment shows card fields
- [ ] Card number formats correctly (spaces)
- [ ] Card expiry validates (MM/YY format)
- [ ] CVV validates (3 digits)
- [ ] UPI payment shows UPI ID field
- [ ] UPI ID validates (name@upi format)
- [ ] Cash on Delivery works
- [ ] Form submission validates all fields
- [ ] Error messages display correctly

#### ✅ Order Confirmation
- [ ] Order success page displays
- [ ] Unique order ID generated
- [ ] Customer details show correctly
- [ ] Delivery address displays
- [ ] Payment method shows
- [ ] Estimated delivery time displays
- [ ] Order items list correctly
- [ ] Order summary totals correct
- [ ] Print receipt works
- [ ] Cart clears after order
- [ ] Order saved in localStorage

### Browser Compatibility
- [ ] Chrome/Edge (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Mobile browsers (iOS Safari, Chrome Mobile)

### Accessibility Tests
- [ ] Keyboard navigation works
- [ ] Focus states visible
- [ ] ARIA labels present
- [ ] Alt text on images
- [ ] Semantic HTML structure
- [ ] Color contrast sufficient

## 🎯 Key Features Implemented

### Performance Optimizations
- **Lazy Loading**: Images load only when visible
- **Debounced Search**: Search executes 300ms after typing stops
- **LocalStorage Caching**: Cart and orders persist locally
- **CSS Animations**: Hardware-accelerated transitions
- **Minimal Dependencies**: Zero external libraries

### Accessibility (WCAG Compliant)
- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigation support
- Focus management
- Screen reader friendly
- Sufficient color contrast

### Responsive Design
- Mobile-first approach
- Breakpoints: 480px, 768px, 1024px
- Flexible grid layouts (CSS Grid & Flexbox)
- Touch-friendly UI elements
- Responsive images

## 🔧 Configuration Options

### Menu Data Location
Menu items are stored in `menu.json`. You can:
- Edit directly in the file
- Replace with your own JSON data
- Fetch from an API by modifying `script.js` line 50

### Image Sources
Current setup uses Unsplash placeholder images. To use local images:
1. Create an `images/` folder
2. Add your food photos
3. Update image paths in `menu.json`:
   ```json
   "image": "images/pizza.jpg"
   ```

### Styling Customization
All styles are in `style.css`:
- Colors: Lines 10-20 (CSS variables)
- Fonts: Line 30
- Spacing: Throughout (uses rem units)
- Animations: Lines 800+

## 📱 Screenshots

### Desktop View
- Full menu grid with filters
- Item detail modal
- Cart sidebar
- Checkout form

### Mobile View
- Responsive menu cards
- Mobile-optimized modal
- Full-screen cart
- Mobile checkout form

## 🐛 Known Limitations

1. **No Real Backend**: All data stored in localStorage (client-side only)
2. **No Real Payments**: Payment processing is simulated
3. **No User Authentication**: No login/signup functionality
4. **No Order Tracking**: Orders stored locally, not on server
5. **Single Restaurant**: Designed for one restaurant, not multi-vendor

## 🚀 Future Enhancements

- [ ] Add user authentication
- [ ] Integrate real payment gateway
- [ ] Add order tracking
- [ ] Implement reviews and ratings
- [ ] Add favorites/wishlist
- [ ] Multi-language support
- [ ] Dark mode toggle
- [ ] Progressive Web App (PWA)
- [ ] Backend API integration

## 📄 License

This project is open source and available for educational and commercial use.

## 👨‍💻 Developer Notes

### Code Structure
- **Modular Functions**: Each feature has dedicated functions
- **Event Delegation**: Efficient event handling
- **ES6+ Syntax**: Modern JavaScript features
- **Comments**: Well-documented code
- **Naming Conventions**: Clear, descriptive names

### Best Practices Followed
- Separation of concerns (HTML/CSS/JS)
- DRY (Don't Repeat Yourself)
- Progressive enhancement
- Graceful degradation
- Mobile-first responsive design

### Performance Tips
- Images are lazy-loaded
- CSS animations use `transform` and `opacity` (GPU-accelerated)
- Minimal DOM manipulation
- Event listeners cleaned up properly
- LocalStorage used efficiently

## 🆘 Troubleshooting

### Cart not persisting?
- Check browser localStorage is enabled
- Clear browser cache and try again

### Images not loading?
- Check internet connection (using Unsplash URLs)
- Replace with local images if needed

### Checkout form not submitting?
- Check all required fields are filled
- Verify validation patterns (phone: 10 digits, pincode: 6 digits)

### Modal not closing?
- Try pressing ESC key
- Click outside modal on overlay
- Refresh page if stuck

## 📞 Support

For issues or questions:
1. Check this README thoroughly
2. Review code comments
3. Test in different browsers
4. Check browser console for errors

## 🎉 Acknowledgments

- Design inspired by modern food delivery apps
- Icons: Unicode emojis (no external dependencies)
- Images: Unsplash (placeholder images)
- Fonts: Google Fonts (Inter, Merriweather)

---

**Built with ❤️ using pure HTML, CSS, and JavaScript**

*No frameworks. No dependencies. Just clean code.*
