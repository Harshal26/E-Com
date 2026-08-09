# 🛒 Shopify Store Setup & CSV Import Guide — Tinyexports

> **Target Store:** `shop.tinyexports.in` (or your `yourstorename.myshopify.com` temporary domain)  
> **Source CSV:** [`data/shopify-products.csv`](file:///e:/Projects/E-com/data/shopify-products.csv)

---

## 📥 Step 1: Upload Products via Shopify CSV Import

1. Log into your **Shopify Admin** (`https://admin.shopify.com/store/YOUR-STORE-NAME`).
2. In the left sidebar, click **Products**.
3. Click the **Import** button near the top right of the Products page.
4. Click **Add file** and select:
   📁 `E:\Projects\E-com\data\shopify-products.csv`
5. Check the box **"Overwrite any current products that have the same handle"** (recommended for clean sync).
6. Click **Upload and continue**.
7. Review the import preview screen (shows 11 products ready to import).
8. Click **Import products**.
9. Wait 30–60 seconds. You will see all 11 products live in your Shopify product catalog!

---

## 🏷️ Step 2: Set Up Smart Collections

Go to **Products** ➔ **Collections** ➔ **Create collection**:

### 1. Hero SKUs / Launch Collection
* **Title:** Batch 1 Hero Launch
* **Collection Type:** Automated
* **Condition:** Tag is equal to `Eco-Friendly`

### 2. Kitchen & Dining
* **Title:** Kitchen & Dining
* **Collection Type:** Automated
* **Condition:** Product category is equal to `Kitchen`

### 3. Home & Decor
* **Title:** Home & Decor
* **Collection Type:** Automated
* **Condition:** Product category is equal to `Home`

### 4. Office & Workspace
* **Title:** Office & Workspace
* **Collection Type:** Automated
* **Condition:** Product category is equal to `Office`

---

## 💳 Step 3: Payment Gateway Setup (Razorpay India)

1. In Shopify Admin, go to **Settings** ➔ **Payments**.
2. Under **Supported payment methods**, click **Add payment methods**.
3. Search for **Razorpay** and click **Activate**.
4. Log into your Razorpay Dashboard ➔ **Settings** ➔ **API Keys** to get your Live Key ID & Secret.
5. Paste Keys into Shopify Razorpay configuration.
6. **Prepaid Discount Configuration:**
   * In Razorpay Dashboard, set up **5% Instant Discount (Cap ₹100)** for all UPI / Card payments.
   * This reduces COD RTO risk by incentivizing prepaid orders.

---

## 🚚 Step 4: Courier & COD Setup (Shiprocket India)

1. Go to **Shopify App Store** ➔ Search & Install **Shiprocket**.
2. Connect your Shiprocket account.
3. Configure **COD Rules:**
   * Enable COD for orders under ₹2,500.
   * Charge ₹49 COD fee.
   * Enable **Shiprocket WhatsApp NDR / Verification** to auto-confirm COD orders before dispatch.

---

## 🌐 Step 5: Custom Sub-domain Mapping (`shop.tinyexports.in`)

1. In Shopify Admin, go to **Settings** ➔ **Domains** ➔ **Connect existing domain**.
2. Enter `shop.tinyexports.in`.
3. In your Domain Registrar (Godaddy / Hostinger / Namecheap / Cloudflare DNS):
   * **CNAME Record:** Name: `shop` | Target: `shops.myshopify.com`
4. Click **Verify connection** in Shopify.

---

## 🔄 Step 6: Post-Purchase Customer Redirection (Shopify ➔ Tinyexports.in)

Place physical unboxing thank-you cards inside every parcel to migrate 2nd-time buyers to your main website at **0% commission**:
* Code: `DIRECT150` (₹150 OFF + Free Shipping on `tinyexports.in`).
* See full redirection playbook: [`docs/shopify-to-direct-funnel-strategy.md`](file:///e:/Projects/E-com/docs/shopify-to-direct-funnel-strategy.md).
