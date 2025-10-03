# 🚀 Quick Start Guide - GourmetEats

## For Non-Technical Users

### How to Run the Website (3 Easy Steps)

#### Step 1: Download the Files
- You should have a folder called `restaurent` with these files:
  - `index.html`
  - `checkout.html`
  - `order-success.html`
  - `style.css`
  - `script.js`
  - `checkout.js`
  - `menu.json`
  - `README.md`

#### Step 2: Open in Browser
- **Windows:** Double-click `index.html`
- **Mac:** Right-click `index.html` → Open With → Browser
- **Alternative:** Drag `index.html` into your browser window

#### Step 3: Start Using!
- The website should now be running in your browser
- Browse the menu, add items to cart, and place orders

---

## 📱 How to Use the Website

### 1️⃣ Browse Menu
- **View all items:** Scroll through the menu
- **Filter by category:** Click buttons (Starters, Mains, Desserts, Drinks)
- **Search:** Type in the search box (e.g., "pizza", "burger")
- **Vegetarian only:** Check the "🌱 Vegetarian Only" box
- **Sort items:** Use the dropdown (by price, name, or rating)

### 2️⃣ View Item Details
- **Click any menu card** to see full details
- **Choose size:** Click Small/Medium/Large buttons
- **Add extras:** Check boxes for add-ons (cheese, toppings, etc.)
- **Select quantity:** Use + and - buttons
- **Watch price update** in real-time
- **Click "Add to Cart"** when ready

### 3️⃣ Manage Your Cart
- **Open cart:** Click the shopping bag icon (top right)
- **Update quantity:** Use + and - buttons next to each item
- **Remove items:** Click "Remove" button
- **Apply coupon:** Type `WELCOME10` and click Apply (10% off!)
- **View totals:** See subtotal, tax, delivery fee, and total

### 4️⃣ Checkout
- **Click "Proceed to Checkout"** in cart
- **Fill in your details:**
  - Name, email, phone number
  - Delivery address with pincode
- **Choose payment method:**
  - 💳 Card (enter card details)
  - 📱 UPI (enter UPI ID)
  - 💵 Cash on Delivery
- **Click "Place Order"**

### 5️⃣ Order Confirmation
- **View your order ID** (save this!)
- **Check delivery time** (estimated)
- **Print receipt** if needed
- **Continue shopping** or close browser

---

## 💡 Tips & Tricks

### Getting the Best Experience
1. **Use a modern browser:** Chrome, Firefox, Safari, or Edge
2. **Enable JavaScript:** Required for the site to work
3. **Allow cookies/storage:** Needed to save your cart
4. **Good internet connection:** For loading food images

### Keyboard Shortcuts
- **Tab:** Navigate through items
- **Enter:** Select/click buttons
- **Esc:** Close modals and cart

### Mobile Users
- **Tap** menu cards to view details
- **Swipe** to scroll through items
- **Pinch zoom** if text is too small
- Cart opens **full screen** on mobile

---

## 🎯 Common Questions

### Q: Do I need to install anything?
**A:** No! Just open `index.html` in any web browser.

### Q: Does this work offline?
**A:** Mostly yes, but food images need internet to load.

### Q: Is my data saved?
**A:** Yes, your cart is saved in your browser (localStorage).

### Q: Can I use this on my phone?
**A:** Yes! The website is fully responsive and mobile-friendly.

### Q: Are payments real?
**A:** No, this is a demo. Payments are simulated for testing.

### Q: Where are orders saved?
**A:** Orders are saved in your browser's local storage (not on a server).

### Q: Can I change menu items?
**A:** Yes! Edit the `menu.json` file (see Customization Guide below).

### Q: What's the coupon code?
**A:** Try `WELCOME10` for 10% off your order!

---

## 🛠️ Customization Guide (For Beginners)

### Change Restaurant Name
1. Open `index.html` in a text editor (Notepad, TextEdit)
2. Find: `<h1>🍽️ GourmetEats</h1>`
3. Change "GourmetEats" to your restaurant name
4. Save and refresh browser

### Change Contact Information
1. Open `index.html` in text editor
2. Scroll to bottom (footer section)
3. Find phone and email
4. Replace with your details
5. Save and refresh

### Add/Edit Menu Items
1. Open `menu.json` in text editor
2. Copy an existing item block
3. Paste and modify:
   ```json
   {
     "id": 26,
     "name": "Your New Dish",
     "category": "Mains",
     "description": "Delicious description",
     "price": 299,
     "sizes": {"Regular": 299},
     "tags": ["vegetarian"],
     "rating": 4.5,
     "spicy": false,
     "image": "https://source.unsplash.com/400x300/?food"
   }
   ```
4. Save and refresh browser

### Change Colors
1. Open `style.css` in text editor
2. Find (near top):
   ```css
   --primary-color: #16a34a;
   ```
3. Replace with your color code
4. Save and refresh

### Change Delivery Fee
1. Open `script.js` in text editor
2. Find: `const DELIVERY_FEE = 49;`
3. Change 49 to your amount
4. Save and refresh

---

## ⚠️ Troubleshooting

### Problem: Website not loading
**Solution:**
- Make sure all files are in the same folder
- Try a different browser
- Check if JavaScript is enabled

### Problem: Images not showing
**Solution:**
- Check internet connection
- Wait a few seconds for images to load
- Try refreshing the page (F5)

### Problem: Cart is empty after refresh
**Solution:**
- Check if browser allows cookies/localStorage
- Try in normal mode (not incognito/private)
- Clear browser cache and try again

### Problem: Can't place order
**Solution:**
- Make sure all required fields are filled
- Check phone number is 10 digits
- Check pincode is 6 digits
- Verify email format is correct

### Problem: Coupon not working
**Solution:**
- Type exactly: `WELCOME10` (all caps)
- Make sure you clicked "Apply" button
- Try removing and re-entering

---

## 📞 Need Help?

### Check These Resources:
1. **README.md** - Full documentation
2. **TESTING.md** - Testing guide
3. Browser console (F12) - Check for errors

### Before Asking for Help:
- [ ] Tried refreshing the page
- [ ] Checked all files are present
- [ ] Tested in different browser
- [ ] Cleared browser cache
- [ ] Read error messages carefully

---

## 🎉 You're All Set!

Your restaurant menu website is ready to use. Enjoy browsing, ordering, and customizing!

**Remember:**
- This is a **demo/prototype** - not connected to real payment systems
- Perfect for **learning**, **testing**, or **showcasing** your menu
- Can be easily **customized** to match your brand
- Works **offline** (except for images)

---

**Happy Ordering! 🍕🍔🍰☕**
