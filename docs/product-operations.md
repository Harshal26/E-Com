# Tinyexports Product & Operations Guide

End-to-end documentation: how products are sourced, how orders flow, who your partners are, and what happens at each step.

---

## Table of Contents

1. [High-Level Architecture](#1-high-level-architecture)
2. [Order Flow (Customer Journey)](#2-order-flow-customer-journey)
3. [Order Flow (Backend / Operations)](#3-order-flow-backend--operations)
4. [Where Products Come From](#4-where-products-come-from)
5. [Shopify & Partner Stack](#5-shopify--partner-stack)
6. [Payment Flows](#6-payment-flows)
7. [Shipping & Returns Flow](#7-shipping--returns-flow)
8. [Current Demo vs Production](#8-current-demo-vs-production)
9. [Status Definitions](#9-status-definitions)

---

## 1. High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        CUSTOMER                                  │
│              (Phone / Laptop — Tinyexports.in)                    │
└───────────────────────────┬─────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                     STOREFRONT                                   │
│  index.html → products → cart → checkout                         │
│  (Current: this repo)  OR  (Future: Shopify)                     │
└───────────────────────────┬─────────────────────────────────────┘
                            │
              ┌─────────────┼─────────────┐
              ▼             ▼             ▼
        ┌──────────┐  ┌──────────┐  ┌──────────┐
        │ Razorpay │  │Shiprocket│  │ WhatsApp │
        │ Payments │  │ Shipping │  │ Support  │
        └──────────┘  └──────────┘  └──────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                   YOUR WAREHOUSE                                 │
│         Delhi NCR — pick, pack, QC, dispatch                     │
└───────────────────────────┬─────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                   SUPPLIERS / ARTISANS                           │
│    IndiaMART · Kerala artisans · Odisha weavers · distributors   │
└─────────────────────────────────────────────────────────────────┘
```

---

## 2. Order Flow (Customer Journey)

This is what your customer experiences — step by step.

```mermaid
flowchart TD
    A[Land on homepage] --> B[Browse / Search products]
    B --> C[Product detail page]
    C --> D{Add to cart or Buy now?}
    D -->|Add to cart| E[Cart page — review items]
    D -->|Buy now| F[Checkout]
    E --> F
    F --> G[Enter name, address, pincode, phone]
    G --> H{Payment method?}
    H -->|UPI / Card / Netbanking| I[Prepaid — 5% discount applied]
    H -->|COD| J[COD fee ₹49 added — max order ₹2,500]
    I --> K[Place order]
    J --> K
    K --> L{Prepaid?}
    L -->|Yes| M[Receive payment link / pay on gateway]
    L -->|No COD| N[WhatsApp confirmation call/message]
    M --> O[Order confirmed email/WhatsApp]
    N --> O
    O --> P[Order packed within 48 hours]
    P --> Q[Shipped — tracking SMS/WhatsApp]
    Q --> R[Delivered]
    R --> S{Happy?}
    S -->|Yes| T[Leave review — repeat purchase]
    S -->|No| U[7-day return request]
```

### Step-by-step (plain English)

| Step | What happens | Where in code (demo) |
|------|--------------|----------------------|
| 1. Browse | Customer sees categories, deals, search | `index.html`, `products.html` |
| 2. Product page | Price, features, Add to Cart / Buy Now | `product-detail.html`, `app.js` |
| 3. Cart | Quantity, price breakdown, free ship at ₹999+ | `cart.html`, `getOrderCharges()` |
| 4. Checkout | Address form, payment choice | `checkout.html`, `initCheckout()` |
| 5. Order placed | Order ID generated (e.g. `EV1A2B3C`) | `app.js` line ~904 |
| 6. Confirmation | Toast + success page | Checkout success UI |
| 7. Fulfillment | *Production only* — pack & ship | Shiprocket + your ops team |

### Pricing rules (customer-facing)

| Rule | Value | Why |
|------|-------|-----|
| Free shipping | Orders ₹999+ | Encourage higher AOV |
| Shipping fee | ₹99 below ₹999 | Cover partial logistics |
| Prepaid discount | 5% off, max ₹100 | Reduce COD/RTO |
| COD fee | ₹49 | Offset RTO risk |
| COD max | ₹2,500 | Limit exposure on refused delivery |

*Source: `app.js` → `STORE_CONFIG` and `data/business-config.json`*

---

## 3. Order Flow (Backend / Operations)

What **you and your team** do when an order comes in.

```mermaid
flowchart TD
    A[New order received] --> B{Payment type?}
    B -->|Prepaid| C[Verify payment in Razorpay dashboard]
    B -->|COD| D[WhatsApp/call customer to confirm]
    C --> E{Payment OK?}
    E -->|No| F[Cancel order — notify customer]
    E -->|Yes| G[Mark: Confirmed]
    D --> H{Customer confirms?}
    H -->|No| F
    H -->|Yes| G
    G --> I[Pick items from inventory]
    I --> J[QC check — damage, completeness]
    J --> K[Pack with branded box + thank-you card]
    K --> L[Create AWB on Shiprocket]
    L --> M[Hand to courier pickup]
    M --> N[Update customer — tracking link]
    N --> O{Delivered?}
    O -->|Yes prepaid| P[Complete]
    O -->|Yes COD| Q[Courier remits COD — reconcile in Shiprocket]
    O -->|RTO| R[Product returns — restock or discard]
    R --> S[Update customer blocklist if repeat RTO]
```

### Operations checklist (print this)

```
NEW ORDER CHECKLIST
───────────────────
□ Order appears in admin (admin/orders.html or Shopify admin)
□ Payment verified OR COD confirmed on WhatsApp
□ Items in stock — if not, notify customer of delay
□ Picked and QC passed
□ Packed with invoice (GST) inside box
□ AWB created on Shiprocket
□ Tracking sent to customer via WhatsApp
□ Order marked "Shipped" in system
□ Follow up if not delivered in 7 days
```

### Who does what

| Role | Responsibility |
|------|----------------|
| **Founder / Ops** | Confirm COD, inventory, dispatch |
| **Customer Support** | WhatsApp replies, returns, tracking queries |
| **Shiprocket** | Courier booking, tracking, COD remittance |
| **Razorpay** | Payment collection, settlement to bank |
| **Suppliers** | Restock when inventory low |

---

## 4. Where Products Come From

Tinyexports uses a **curated inventory model** — you buy products upfront from suppliers, store them, and ship when customers order.

### Sourcing model (3 types)

```
Type 1: ARTISAN DIRECT
──────────────────────
You → Artisan cooperative → Product → Your warehouse → Customer

Examples:
• Coconut shell bowls — Kerala artisans
• Sabai grass baskets — Odisha tribal weavers
• Macramé wall hangings — Rajasthan makers

Pros: Unique story, investor/Instagram appeal
Cons: Variable quality, longer lead time, higher MOQ negotiation


Type 2: INDIAMART / WHOLESALE
─────────────────────────────
You → IndiaMART supplier → Bulk buy → Your warehouse → Customer

Examples:
• Bamboo cutlery — Assam/UP manufacturers
• Borosilicate bottles — Gujarat glass units
• Bamboo laptop stand — Delhi NCR suppliers

Pros: Consistent SKU, scalable, faster restock
Cons: Less unique, need sample QC, competitor can copy


Type 3: BRAND DISTRIBUTOR
─────────────────────────
You → Authorized distributor → Product → Your warehouse → Customer

Examples:
• Beeswax food wraps — organic kitchen brands
• Cork yoga mat — fitness eco brands

Pros: Quality assured, sometimes marketing assets included
Cons: Lower margin, less differentiation
```

### Product → Supplier map

Full details in **`data/suppliers.json`**. Summary:

| ID | Product | Source region | Est. cost | Lead time |
|----|---------|---------------|-----------|-----------|
| 1 | Bamboo cutlery | Assam/UP | ₹280 | 7 days |
| 2 | Glass bottle | Gujarat | ₹450 | 10 days |
| 3 | Desk organizer | Saharanpur | ₹650 | 14 days |
| 4 | Coconut bowls | Kerala | ₹380 | 12 days |
| 5 | Cork yoga mat | Mumbai/Bangalore | ₹1,200 | 7 days |
| 6 | Wireless charger | ⚠️ BIS required | ₹550 | 15 days |
| 7 | Macramé hanging | Rajasthan/WB | ₹420 | 10 days |
| 8 | Terrarium | Firozabad/Delhi | ₹720 | 10 days |
| 9 | Beeswax wraps | Organic brands | ₹220 | 5 days |
| 10 | Laptop stand | Delhi NCR | ₹780 | 8 days |
| 11 | Sabai baskets | Odisha | ₹420 | 14 days |
| 12 | Loofah 6-pack | TN/Karnataka | ₹120 | 5 days |

### Restock trigger

When stock hits **20% of last order quantity**, reorder from supplier. Track in admin or a simple Google Sheet until you have proper inventory software.

---

## 5. Shopify & Partner Stack

Your current store is **custom HTML/JS** (this repo). For production, many Indian D2C brands use **Shopify India**. Here is your recommended partner stack for either path.

### If you migrate to Shopify

| Partner | Category | What they do for you |
|---------|----------|----------------------|
| **Shopify** | Platform | Store, checkout, product CMS, mobile app |
| **Razorpay** | Payments | UPI, cards, netbanking (via Shopify integration) |
| **Shiprocket** | Shipping | AWB, multi-courier, COD, RTO analytics |
| **Judge.me** | Reviews | Collect & display real customer reviews |
| **Interakt / WATI** | WhatsApp | Automated order updates, COD confirm, support |
| **Plug in SEO** | SEO | Meta tags, sitemap, Google indexing |
| **ReConvert** | Upsell | Post-purchase bundles ("Add loofah for ₹399") |

Full app list: `data/suppliers.json` → `shopifyStack`

### If you stay on this custom codebase

| Partner | Integration needed |
|---------|-------------------|
| **Razorpay** | Payment gateway API + webhook for order confirm |
| **Shiprocket** | Create order API when payment succeeds |
| **WhatsApp Business API** | Order notifications (via Interakt or manual) |
| **Netlify/Vercel** | Host static site |
| **Supabase/Firebase** | Replace localStorage with real order database |

### Your "Shopify workers" (team + tools)

This is who works on your store day-to-day:

| "Worker" | Type | Job |
|----------|------|-----|
| **You (Founder)** | Human | Strategy, supplier deals, investor |
| **Ops person** | Human | Pick, pack, ship, returns |
| **Support** | Human | WhatsApp + email customer queries |
| **Shiprocket** | Tool | Courier booking & tracking |
| **Razorpay** | Tool | Money collection |
| **Shopify** | Platform | Store management (if migrated) |
| **Meta Ads Manager** | Tool | Instagram/Facebook ads |
| **Cursor / AI agents** | Tool | Code, docs, product research |

---

## 6. Payment Flows

### Prepaid (UPI / Card / Netbanking) — Recommended

```
Customer clicks "Place Order"
        ↓
Redirect to Razorpay checkout (UPI QR / card form)
        ↓
Payment success webhook → your server/Shopify
        ↓
Order status: PAID → CONFIRMED
        ↓
Ops picks and ships within 48 hours
        ↓
Razorpay settles to your bank in T+2 days
```

**Customer benefit:** 5% prepaid discount (max ₹100) — configured in `STORE_CONFIG`.

### COD (Cash on Delivery)

```
Customer clicks "Place Order" (COD selected)
        ↓
Order status: COD CONFIRMATION NEEDED
        ↓
You WhatsApp/call customer within 2 hours
        ↓
If confirmed → CONFIRMED → ship
If no reply in 24h → CANCEL
        ↓
Courier collects cash from customer
        ↓
Shiprocket remits COD to your bank (weekly cycle, minus fees)
```

**Rules:**
- COD max order: **₹2,500**
- COD fee charged to customer: **₹49**
- Always confirm COD orders before dispatch — reduces RTO 20–40%

---

## 7. Shipping & Returns Flow

### Shipping

| Zone | Delivery time | Courier |
|------|---------------|---------|
| Metro (Delhi, Mumbai, Bangalore) | 2–4 days | Delhivery / BlueDart |
| Tier 2 | 4–6 days | Shiprocket auto-select |
| Remote | 6–10 days | India Post fallback |

**Packaging standard:**
- Branded box or eco kraft mailer
- Bubble wrap for glass/ceramic
- Thank-you card + return instructions insert
- GST invoice inside

### Returns (7-day policy)

```mermaid
flowchart TD
    A[Customer requests return] --> B[Support verifies — within 7 days?]
    B -->|No| C[Reject — policy exceeded]
    B -->|Yes| D[Reason: damaged / wrong / changed mind]
    D --> E[Generate reverse pickup via Shiprocket]
    E --> F[Customer packs item]
    F --> G[Courier picks up]
    G --> H[Item received at warehouse]
    H --> I{QC pass?}
    I -->|Yes| J[Refund to original payment / UPI]
    I -->|No| K[Partial refund or reject — photos required]
```

**Return policy page:** `pages/returns.html`  
**Shipping policy page:** `pages/shipping.html`

---

## 8. Current Demo vs Production

| Feature | Demo (now) | Production (target) |
|---------|------------|---------------------|
| Product catalog | ✅ `products.json` | Same or Shopify products |
| Cart | ✅ localStorage | Server-side or Shopify cart |
| Checkout form | ✅ Works | Same + validation |
| Order storage | ⚠️ localStorage only | Database / Shopify orders |
| Payment | ❌ Simulated | Razorpay live |
| Shipping | ❌ None | Shiprocket AWB |
| Email/SMS | ❌ None | WhatsApp + email via Interakt |
| Admin orders | ⚠️ Reads localStorage | Real order sync |
| Reviews | ⚠️ Fake numbers | Judge.me real reviews |
| Inventory | ❌ Not tracked | Stock count per SKU |

### To go live — minimum integration list

1. **Razorpay** — payment gateway on checkout
2. **Shiprocket** — AWB on order confirm
3. **WhatsApp Business** — manual or Interakt automation
4. **GST invoicing** — ClearTax / Zoho Invoice / Shopify tax
5. **Google Analytics 4** — track conversion funnel

---

## 9. Status Definitions

Use these statuses consistently in admin and customer communication.

| Status | Meaning | Next action |
|--------|---------|-------------|
| `Payment Link Pending` | Prepaid order placed, awaiting payment | Send Razorpay link |
| `COD Confirmation Needed` | COD order — not yet verified | WhatsApp customer |
| `Confirmed` | Payment/ COD verified | Pick & pack |
| `Packed` | Ready for courier | Create AWB |
| `Shipped` | AWB generated, with courier | Send tracking |
| `In Transit` | Moving through courier network | Monitor |
| `Delivered` | Customer received | Ask for review |
| `RTO` | Return to origin — refused/failed | Restock, block repeat offenders |
| `Return Requested` | Customer wants return | Arrange reverse pickup |
| `Refunded` | Money returned | Close order |
| `Cancelled` | Order cancelled before ship | Release inventory |

---

## Quick Reference Links

| Resource | Path |
|----------|------|
| Product catalog | `data/products.json` |
| Supplier sourcing | `data/suppliers.json` |
| Business rules | `data/business-config.json` |
| Profit calculator | `tools/calculator.html` |
| Product research | `tools/research.html` |
| Admin dashboard | `admin/index.html` |
| Admin orders | `admin/orders.html` |
| Strategy review | `docs/strategy-review.md` |
| Investor pitch | `docs/investor-pitch.md` |

---

*This document is the source of truth for Tinyexports operations. Update when you connect Razorpay, Shiprocket, or migrate to Shopify.*
