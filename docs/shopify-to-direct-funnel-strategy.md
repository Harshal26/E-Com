# 🚀 Shopify Launch & Customer Redirection Strategy (Shopify ➔ Tinyexports.in)

> **Goal:** Utilize Shopify as the high-converting sales engine while systematically transitioning repeat customers and high-intent traffic to your own D2C storefront (**Tinyexports.in**) for 0% commission, higher margins, and direct customer ownership.

---

## 🎯 Dual-Channel Architecture

```
                 ┌───────────────────────────────────────────────┐
                 │                META / GOOGLE ADS              │
                 └───────────────────────┬───────────────────────┘
                                         │
                                         ▼
                 ┌───────────────────────────────────────────────┐
                 │                SHOPIFY STORE                  │
                 │    (Fast Checkout, Razorpay, Shiprocket COD)   │
                 └───────────────────────┬───────────────────────┘
                                         │  Post-Purchase Funnel
                                         │  (QR Insert, WhatsApp, Email)
                                         ▼
                 ┌───────────────────────────────────────────────┐
                 │               TINYEXPORTS.IN                  │
                 │   (Brand Hub, Exclusive Bundles, Loyalty Club)│
                 └───────────────────────────────────────────────┘
```

---

## 📦 1. Shopify Store Setup & Product Import

All product data for Batch 1 has been formatted into Shopify-standard import CSV:
📁 `data/shopify-products.csv`

### Batch 1 Active Products (Ready to Import):

1. **Organic Beeswax Food Wraps (Set of 5)** — ₹799 (MRP ₹1,199)
2. **Bamboo Cutlery Travel Set** — ₹899 (MRP ₹1,499)
3. **Natural Loofah Kitchen Sponge (6 Pack)** — ₹449 (MRP ₹699)
4. **Jute & Cotton Macramé Wall Hanging** — ₹1,599 (MRP ₹2,299)
5. **Coconut Shell Bowl Set (4 Pcs)** — ₹1,199 (MRP ₹1,799)
6. **Handwoven Sabai Grass Basket Set** — ₹1,399 (MRP ₹1,999)

*(Note: Bamboo Wireless Charger excluded due to BIS compliance requirements).*

### Step-by-Step Shopify Setup Checklist:
- [ ] Go to **Shopify Admin** ➔ **Products** ➔ **Import** ➔ Upload `data/shopify-products.csv`.
- [ ] Set up **Shiprocket** integration for automated courier assignment, COD serviceability checking, and NDR/RTO management.
- [ ] Connect **Razorpay** payment gateway (configure 5% prepaid discount to reduce COD RTO).
- [ ] Domain Routing:
  - `shop.tinyexports.in` ➔ Shopify Store (Checkout Engine)
  - `tinyexports.in` ➔ Main Custom Brand Store

---

## 🔄 2. The Customer Redirection Playbook (Shopify ➔ Tinyexports.in)

Acquiring customers via paid ads on Shopify costs CAC (Customer Acquisition Cost). **Your 2nd order onwards must happen on `tinyexports.in` with ₹0 CAC.**

### Tactic 1: Premium Physical Unboxing Insert (Highest Conversion)
Include a branded 350 GSM matte thank-you card inside every Shopify parcel:
- **Front:** *"Thank you for supporting Indian Artisans! 🌿"* + QR Code.
- **Back:** *"Scan to unlock ₹150 OFF your next order + Free Shipping exclusively at tinyexports.in"* (Use coupon code: `DIRECT150`).
- **Impact:** Converts 15%–22% of first-time buyers into direct website customers.

### Tactic 2: Product Authenticity & Artisan Story QR Code
Place a small eco-sticker on product packaging:
- *"Scan to verify product authenticity and meet the artisan who crafted your item."*
- QR Code links directly to `tinyexports.in/pages/artisan-stories.html`.
- Once on `tinyexports.in`, a sticky bottom bar offers an exclusive direct bundle discount.

### Tactic 3: Post-Purchase WhatsApp & Email Automation
Using Interakt / Wati / Klaviyo:
- **Day 0 (Order Confirmation):** "Your order is packed! View live tracking on tinyexports.in"
- **Day 3 (Delivery Day):** "How to care for your [Product Name] 🌿 + Join the Eco-Rewards Club on tinyexports.in"
- **Day 10 (Restock / Cross-Sell):** "Loved your Beeswax Wraps? Get the Complete Kitchen Zero-Waste Bundle only at tinyexports.in with ₹200 OFF."

### Tactic 4: Direct-Store Exclusives & Bundle Arbitrage
- **Shopify:** List only single SKUs (Beeswax Wraps, Cutlery, Loofahs).
- **Tinyexports.in:** Offer **Exclusive Zero-Waste Bundles** (e.g., Kitchen Starter Kit @ ₹1,799) and Limited Edition Artisan Crafts that are **NOT available on Shopify**.

### Tactic 5: Loyalty Points & "Eco-Points" Multiplier
- Orders on Shopify earn **1x Eco-Point per ₹10**.
- Orders on `tinyexports.in` earn **3x Eco-Points per ₹10** + free surprise eco-gift on orders above ₹1,499.

---

## 📈 Key Metrics to Track Funnel Success

| Metric | Target | How to Track |
|--------|--------|--------------|
| **Shopify First-Time Orders** | 100% of New Ads Traffic | Shopify Analytics |
| **Direct Migration Rate** | 20%+ of Shopify buyers make 2nd purchase on `tinyexports.in` | Google Analytics / Coupon `DIRECT150` |
| **Prepaid Order %** | 45%+ (reduces RTO) | Razorpay Dashboard |
| **RTO Rate (Return to Origin)** | < 12% | Shiprocket Panel |

---

## 🛠️ Summary of Created Files

1. 📊 **Full BaapStore Product Catalog Excel:**
   [Baapstore_Catalog_Full.xlsx](file:///e:/Projects/E-com/Baapstore_Catalog/Baapstore_Catalog_Full.xlsx)
2. 📄 **Full BaapStore Product Catalog CSV:**
   [Baapstore_Catalog_Full.csv](file:///e:/Projects/E-com/Baapstore_Catalog/Baapstore_Catalog_Full.csv)
3. 🛒 **Shopify Product Import Ready CSV:**
   [shopify-products.csv](file:///e:/Projects/E-com/data/shopify-products.csv)
4. 📘 **Shopify ➔ Tinyexports Redirection Strategy Guide:**
   [shopify-to-direct-funnel-strategy.md](file:///e:/Projects/E-com/docs/shopify-to-direct-funnel-strategy.md)
