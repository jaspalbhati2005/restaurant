# Testing Guide - GourmetEats Restaurant Menu

## Quick Test Scenarios

### 🧪 Test 1: Browse and Search (2 minutes)
**Steps:**
1. Open `index.html` in browser
2. Verify all 25 menu items load
3. Click "Starters" category - should show only starters
4. Type "pizza" in search - should filter to pizza items
5. Check "Vegetarian Only" - should show only veg items
6. Select "Price: Low to High" - items should reorder

**Expected Results:**
- ✅ All filters work independently and together
- ✅ Search is case-insensitive
- ✅ Images load with lazy loading
- ✅ No console errors

---

### 🧪 Test 2: Item Modal & Dynamic Pricing (3 minutes)
**Steps:**
1. Click on "Margherita Pizza" card
2. Modal should open with full details
3. Select "Large" size - price should change to ₹349
4. Check "Extra Cheese" (+₹40) - price should update to ₹389
5. Check "Olives" (+₹20) - price should update to ₹409
6. Increase quantity to 2 - total should be ₹818
7. Click "Add to Cart"
8. Verify toast notification appears
9. Cart count should show "1" (1 item, qty 2)

**Expected Results:**
- ✅ Price updates in real-time
- ✅ All calculations correct
- ✅ Toast shows success message
- ✅ Modal closes after adding

---

### 🧪 Test 3: Cart Management (3 minutes)
**Steps:**
1. Add 2-3 different items to cart
2. Click cart icon in header
3. Cart sidebar should slide in from right
4. Verify all items show with correct details
5. Change quantity of first item using +/- buttons
6. Click "Remove" on second item
7. Verify subtotal updates correctly
8. Type "WELCOME10" in coupon field and click Apply
9. Verify 10% discount appears
10. Check tax (5%) and delivery fee calculations
11. Verify total is correct

**Expected Results:**
- ✅ Cart shows all items
- ✅ Quantity updates work
- ✅ Remove item works
- ✅ Coupon applies correctly
- ✅ All calculations accurate

---

### 🧪 Test 4: Cart Persistence (1 minute)
**Steps:**
1. With items in cart, refresh the page (F5)
2. Click cart icon
3. Verify all items still in cart
4. Close browser tab
5. Reopen `index.html`
6. Check cart again

**Expected Results:**
- ✅ Cart persists after refresh
- ✅ Cart persists after closing/reopening
- ✅ All item details preserved

---

### 🧪 Test 5: Checkout Form Validation (4 minutes)
**Steps:**
1. Add items to cart
2. Click "Proceed to Checkout"
3. Try submitting empty form - should show errors
4. Fill in form with invalid data:
   - Email: "notanemail" - should error
   - Phone: "123" - should error (needs 10 digits)
   - Pincode: "12345" - should error (needs 6 digits)
5. Fill all fields correctly:
   - First Name: "John"
   - Last Name: "Doe"
   - Email: "john@example.com"
   - Phone: "9876543210"
   - Address: "123 Main Street"
   - City: "Mumbai"
   - Pincode: "400001"
6. Select "Card" payment
7. Enter card details:
   - Card Number: "1234567890123456"
   - Expiry: "12/25"
   - CVV: "123"
8. Click "Place Order"

**Expected Results:**
- ✅ Validation errors show for invalid fields
- ✅ Valid data passes validation
- ✅ Card number auto-formats with spaces
- ✅ Expiry auto-formats as MM/YY
- ✅ Form submits successfully

---

### 🧪 Test 6: Order Confirmation (2 minutes)
**Steps:**
1. After placing order, verify redirect to success page
2. Check order ID is displayed
3. Verify customer details are correct
4. Check delivery address shows
5. Verify order items list
6. Check order summary totals
7. Click "Print Receipt" - print dialog should open
8. Click "Continue Shopping" - should go back to menu
9. Check cart - should be empty

**Expected Results:**
- ✅ Order ID generated (ORD + timestamp)
- ✅ All details display correctly
- ✅ Estimated delivery time shown
- ✅ Print function works
- ✅ Cart cleared after order

---

### 🧪 Test 7: Responsive Design (3 minutes)
**Steps:**
1. Open browser DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Test on different screen sizes:
   - Mobile (375px) - iPhone SE
   - Tablet (768px) - iPad
   - Desktop (1920px)
4. Verify:
   - Menu grid adjusts columns
   - Navigation becomes hamburger on mobile
   - Modal is scrollable on small screens
   - Cart sidebar is full-width on mobile
   - Checkout form stacks on mobile

**Expected Results:**
- ✅ Layout adapts to all screen sizes
- ✅ No horizontal scrolling
- ✅ Touch targets adequate size
- ✅ Text readable at all sizes

---

### 🧪 Test 8: Keyboard Navigation (2 minutes)
**Steps:**
1. Open `index.html`
2. Press Tab key repeatedly
3. Verify focus moves through:
   - Search input
   - Category buttons
   - Menu cards
   - Cart button
4. Click a menu card, then press ESC
5. Modal should close
6. Open cart, press ESC
7. Cart should close

**Expected Results:**
- ✅ All interactive elements focusable
- ✅ Focus visible (outline)
- ✅ ESC closes modals
- ✅ Tab order logical

---

### 🧪 Test 9: Edge Cases (3 minutes)
**Steps:**
1. Search for "xyz123" (non-existent)
   - Should show "No items found"
2. Try coupon "INVALID"
   - Should show error toast
3. Try to checkout with empty cart
   - Should redirect to menu
4. Enter card expiry "13/20" (invalid month)
   - Should show validation error
5. Enter card expiry "01/20" (past date)
   - Should show validation error
6. Add same item twice with different sizes
   - Should create separate cart entries

**Expected Results:**
- ✅ Graceful handling of edge cases
- ✅ Appropriate error messages
- ✅ No crashes or console errors

---

### 🧪 Test 10: Performance (2 minutes)
**Steps:**
1. Open browser DevTools > Network tab
2. Reload page
3. Check:
   - Page load time
   - Number of requests
   - Total page size
4. Open DevTools > Performance tab
5. Scroll through menu
6. Check for smooth 60fps scrolling

**Expected Results:**
- ✅ Page loads in < 2 seconds
- ✅ Smooth scrolling
- ✅ No layout shifts
- ✅ Images lazy load

---

## Browser Compatibility Checklist

Test in multiple browsers:

- [ ] **Chrome** (latest)
  - [ ] All features work
  - [ ] No console errors
  
- [ ] **Firefox** (latest)
  - [ ] All features work
  - [ ] No console errors
  
- [ ] **Safari** (latest)
  - [ ] All features work
  - [ ] No console errors
  
- [ ] **Edge** (latest)
  - [ ] All features work
  - [ ] No console errors

- [ ] **Mobile Safari** (iOS)
  - [ ] Touch interactions work
  - [ ] Modals display correctly
  
- [ ] **Chrome Mobile** (Android)
  - [ ] Touch interactions work
  - [ ] Modals display correctly

---

## Accessibility Checklist

- [ ] All images have alt text
- [ ] Form inputs have labels
- [ ] Buttons have descriptive text or aria-labels
- [ ] Color contrast meets WCAG AA standards
- [ ] Keyboard navigation works
- [ ] Focus indicators visible
- [ ] ARIA roles used appropriately
- [ ] Screen reader friendly (test with NVDA/JAWS)

---

## Common Issues & Solutions

### Issue: Cart not saving
**Solution:** Check if browser allows localStorage. Try in incognito mode.

### Issue: Images not loading
**Solution:** Check internet connection. Unsplash URLs require internet.

### Issue: Modal stuck open
**Solution:** Press ESC or refresh page.

### Issue: Checkout redirects to menu
**Solution:** Cart is empty. Add items first.

### Issue: Coupon not working
**Solution:** Use exact code "WELCOME10" (case-sensitive).

---

## Performance Benchmarks

**Target Metrics:**
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Total Page Size: < 500KB (without images)
- Lighthouse Score: > 90

**Test with:**
```bash
# Chrome DevTools > Lighthouse
# Run audit on index.html
```

---

## Automated Testing (Optional)

### Using Cypress (if installed)

Create `cypress/e2e/restaurant.cy.js`:

```javascript
describe('Restaurant Menu Tests', () => {
  beforeEach(() => {
    cy.visit('index.html');
  });

  it('loads menu items', () => {
    cy.get('.menu-card').should('have.length.greaterThan', 0);
  });

  it('filters by category', () => {
    cy.contains('button', 'Starters').click();
    cy.get('.menu-card').each(($card) => {
      cy.wrap($card).should('contain', 'Starters');
    });
  });

  it('adds item to cart', () => {
    cy.get('.menu-card').first().click();
    cy.get('#addToCartBtn').click();
    cy.get('#cartCount').should('not.contain', '0');
  });

  it('completes checkout', () => {
    // Add item
    cy.get('.menu-card').first().click();
    cy.get('#addToCartBtn').click();
    
    // Go to checkout
    cy.get('#cartBtn').click();
    cy.get('#checkoutBtn').click();
    
    // Fill form
    cy.get('#firstName').type('John');
    cy.get('#lastName').type('Doe');
    cy.get('#email').type('john@example.com');
    cy.get('#phone').type('9876543210');
    cy.get('#address').type('123 Main St');
    cy.get('#city').type('Mumbai');
    cy.get('#pincode').type('400001');
    
    // Submit
    cy.get('#placeOrderBtn').click();
    
    // Verify success
    cy.url().should('include', 'order-success.html');
  });
});
```

---

## Final Checklist Before Deployment

- [ ] All 25 menu items display correctly
- [ ] Search, filter, sort all work
- [ ] Item modal shows correct dynamic pricing
- [ ] Cart persists after refresh
- [ ] Checkout form validates properly
- [ ] Order confirmation displays
- [ ] Responsive on all devices
- [ ] Keyboard accessible
- [ ] No console errors
- [ ] README.md is complete
- [ ] All files present in project folder

---

## Test Data

### Valid Test Inputs

**Customer Info:**
- Name: John Doe
- Email: john.doe@example.com
- Phone: 9876543210

**Address:**
- Street: 123 Main Street, Apartment 4B
- City: Mumbai
- Pincode: 400001

**Card Details:**
- Card Number: 4532015112830366
- Expiry: 12/25
- CVV: 123

**UPI:**
- UPI ID: john@paytm

**Valid Coupon:**
- Code: WELCOME10

---

**Happy Testing! 🎉**

If all tests pass, your restaurant menu website is ready to use!
