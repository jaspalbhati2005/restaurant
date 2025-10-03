# 📸 Food Images Guide - GourmetEats

## Current Setup

अभी website **Unsplash** के placeholder images use कर रही है जो automatically load होती हैं।

## Option 1: Download Real Food Photos (Recommended)

### Free Stock Photo Websites:
1. **Unsplash** - https://unsplash.com/s/photos/food
2. **Pexels** - https://www.pexels.com/search/food/
3. **Pixabay** - https://pixabay.com/images/search/food/

### Steps to Add Local Images:

#### Step 1: Create Images Folder
```
restaurent/
└── images/
    ├── margherita-pizza.jpg
    ├── paneer-tikka.jpg
    ├── burger.jpg
    ├── brownie.jpg
    └── ... (और items के लिए)
```

#### Step 2: Download Images
नीचे दिए गए direct download links से images download करें:

**Starters:**
- Paneer Tikka: https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400
- Chicken Wings: https://images.unsplash.com/photo-1608039755401-742074f0548d?w=400
- Caesar Salad: https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400
- Spring Rolls: https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400
- Nachos: https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400
- Garlic Bread: https://images.unsplash.com/photo-1573140401552-388e29d6e4d9?w=400

**Mains:**
- Margherita Pizza: https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400
- Classic Burger: https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400
- Pepperoni Pizza: https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400
- Pasta Alfredo: https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400
- Fish and Chips: https://images.unsplash.com/photo-1579208575657-c595a05383b7?w=400
- BBQ Chicken Pizza: https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400
- Grilled Chicken Sandwich: https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400
- Biryani: https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400
- Veggie Burger: https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400
- Tacos: https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400

**Desserts:**
- Chocolate Brownie: https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=400
- Tiramisu: https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400
- Cheesecake: https://images.unsplash.com/photo-1533134486753-c833f0ed4866?w=400
- Ice Cream Sundae: https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400

**Drinks:**
- Virgin Mojito: https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400
- Mango Smoothie: https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400
- Iced Coffee: https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400
- Fresh Lime Soda: https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9d?w=400
- Chocolate Milkshake: https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400

#### Step 3: Update menu.json
`menu.json` file में image paths को update करें:

```json
{
  "id": 1,
  "name": "Margherita Pizza",
  "image": "images/margherita-pizza.jpg"
}
```

## Option 2: Use Better Unsplash URLs (Current)

अभी के URLs को और specific बना सकते हैं:

```json
{
  "id": 1,
  "name": "Margherita Pizza",
  "image": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop"
}
```

## Option 3: Quick Download Script

### Windows (PowerShell):
```powershell
# Create images folder
New-Item -ItemType Directory -Force -Path "images"

# Download images (example)
Invoke-WebRequest -Uri "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400" -OutFile "images/margherita-pizza.jpg"
```

### Using Browser:
1. Right-click on any Unsplash image link above
2. Select "Save Link As..."
3. Save to `restaurent/images/` folder
4. Rename file appropriately

## Recommended Image Specifications

- **Format:** JPG or WebP
- **Size:** 400x300 pixels (4:3 ratio)
- **File Size:** < 100 KB per image
- **Quality:** 80-85%

## Image Optimization Tools

1. **TinyPNG** - https://tinypng.com/ (compress images)
2. **Squoosh** - https://squoosh.app/ (resize & compress)
3. **ImageOptim** - https://imageoptim.com/ (Mac)

## Complete Image List for All 25 Items

### Download करने के लिए:

1. **Margherita Pizza** → `images/margherita-pizza.jpg`
2. **Paneer Tikka** → `images/paneer-tikka.jpg`
3. **Classic Burger** → `images/burger.jpg`
4. **Chocolate Brownie** → `images/brownie.jpg`
5. **Virgin Mojito** → `images/mojito.jpg`
6. **Chicken Wings** → `images/chicken-wings.jpg`
7. **Caesar Salad** → `images/caesar-salad.jpg`
8. **Pepperoni Pizza** → `images/pepperoni-pizza.jpg`
9. **Pasta Alfredo** → `images/pasta-alfredo.jpg`
10. **Tiramisu** → `images/tiramisu.jpg`
11. **Mango Smoothie** → `images/mango-smoothie.jpg`
12. **Fish and Chips** → `images/fish-chips.jpg`
13. **Spring Rolls** → `images/spring-rolls.jpg`
14. **BBQ Chicken Pizza** → `images/bbq-pizza.jpg`
15. **Cheesecake** → `images/cheesecake.jpg`
16. **Iced Coffee** → `images/iced-coffee.jpg`
17. **Grilled Chicken Sandwich** → `images/chicken-sandwich.jpg`
18. **Nachos Supreme** → `images/nachos.jpg`
19. **Biryani** → `images/biryani.jpg`
20. **Ice Cream Sundae** → `images/ice-cream.jpg`
21. **Fresh Lime Soda** → `images/lime-soda.jpg`
22. **Veggie Burger** → `images/veggie-burger.jpg`
23. **Garlic Bread** → `images/garlic-bread.jpg`
24. **Chocolate Milkshake** → `images/milkshake.jpg`
25. **Tacos** → `images/tacos.jpg`

## After Adding Local Images

Website को offline भी चला सकते हैं! बस `index.html` open करें।

---

**Note:** अभी website Unsplash URLs use कर रही है जो internet के साथ काम करती हैं। Local images add करने के बाद offline भी काम करेगी!
