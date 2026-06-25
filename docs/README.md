# Tinyexports Documentation Hub

Welcome. This folder contains everything you need to **understand, run, and pitch** your Tinyexports e-commerce business in India.

---

## Start Here (5-minute read)

| If you want to… | Read this |
|-----------------|-----------|
| Understand what's strong/weak in your plan | [Strategy Review](./strategy-review.md) |
| Pitch to investors | [Investor Pitch Deck (written)](./investor-pitch.md) |
| See how orders move from click to delivery | [Product & Operations](./product-operations.md) |
| Know where products come from | [data/suppliers.json](../data/suppliers.json) |
| Know business rules (shipping, COD, etc.) | [data/business-config.json](../data/business-config.json) |

---

## Your Business in One Sentence

**Tinyexports** is a curated D2C eco-friendly lifestyle brand for India — selling sustainable home, kitchen, and office products sourced from Indian artisans and ethical manufacturers, delivered nationwide with UPI/COD.

---

## Current Stage: Honest Status

| Area | Status | What this means |
|------|--------|-----------------|
| Storefront | ✅ Built | Beautiful demo store in this repo |
| Products | ✅ 12 SKUs catalogued | Demo data in `data/products.json` |
| Orders | ⚠️ Demo only | Saved in browser localStorage — not real |
| Payments | ❌ Not live | Need Razorpay + GST before first sale |
| Shipping | ❌ Not live | Need Shiprocket + warehouse address |
| Reviews | ⚠️ Placeholder | Replace with real reviews before launch |

**You are at: "Pre-launch MVP"** — the store looks ready, but backend operations are not connected yet. That's normal. The docs below tell you exactly what to do next.

---

## Document Map

```
docs/
├── README.md                 ← You are here
├── strategy-review.md        ← Expert review + action plan
├── investor-pitch.md         ← Copy-paste pitch for investors
└── product-operations.md     ← Order flows, sourcing, Shopify stack

data/
├── products.json             ← Product catalog
├── suppliers.json            ← Where each product is sourced
└── business-config.json      ← Brand, legal, KPIs, tech stack

.cursor/skills/
└── india-ecommerce-expert/   ← AI agent skill (your e-com assistant)
```

---

## Quick Glossary (India E-commerce)

| Term | Meaning |
|------|---------|
| **D2C** | Direct-to-Consumer — you sell without Amazon/Flipkart middleman |
| **COD** | Cash on Delivery — customer pays when package arrives |
| **RTO** | Return to Origin — customer refused delivery; you lose shipping cost |
| **AOV** | Average Order Value — typical cart size (yours: ~₹1,200 target) |
| **CAC** | Customer Acquisition Cost — what you spend on ads per sale |
| **MOQ** | Minimum Order Quantity — minimum units supplier will sell |
| **GST** | Goods & Services Tax — mandatory tax registration for selling |
| **AWB** | Air Waybill — courier tracking number |
| **SKU** | Stock Keeping Unit — one product variant |

---

## How to Use With Other AI Tools (Antigravity, Codex, Cursor)

1. Point all agents to **`AGENTS.md`** at project root — shared instructions.
2. In Cursor, invoke the skill: **`india-ecommerce-expert`** for business questions.
3. Keep **`data/business-config.json`** updated when rules change (shipping fee, COD cap, etc.).
4. Use **`tools/calculator.html`** before adding any new product.
5. Use **`tools/research.html`** to score products before listing them.

---

## Next 7 Days Checklist

- [ ] Register business + GST (or confirm timeline)
- [ ] Order samples for top 3 products (cutlery, beeswax wraps, loofah)
- [ ] Open Razorpay merchant account
- [ ] Open Shiprocket account + link pickup address
- [ ] Replace placeholder WhatsApp number in `app.js`
- [ ] Decide: **Shopify migration** vs **stay custom + Razorpay API**
- [ ] Run profit calculator on all 12 SKUs — drop any below 30% margin

---

*Last updated: June 2025 — update `business-config.json` when facts change.*
