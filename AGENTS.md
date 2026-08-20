# Inovistics — AI Agent Instructions

This file tells **Cursor, Antigravity, Codex, and any other AI** how to help with this project.

---

## Project Overview

**Inovistics** (registered as **Inovistics Global Solutions**, an HES Group Enterprise) is an India-focused D2C e-commerce business selling curated kitchen, electronics, and lifestyle products. Tagline: *Intelligent Systems. Global Commerce.* The codebase is a static HTML/CSS/JS storefront with admin tools — currently a **pre-launch MVP** (demo orders in localStorage).

---

## Before Making Changes

1. Read **`data/business-config.json`** for brand name, shipping rules, and business stage
2. Read **`docs/strategy-review.md`** for strategic context and known gaps
3. Read **`docs/product-operations.md`** for order flows and partner stack
4. Do **not** treat demo review counts/ratings as real — flag if user wants to go live

---

## Key Files

| File | Purpose |
|------|---------|
| `app.js` | Store logic, cart, checkout, `STORE_CONFIG` |
| `data/products.json` | Product catalog (12 SKUs) |
| `data/suppliers.json` | Sourcing map + Shopify partner stack |
| `data/business-config.json` | Brand, legal checklist, KPIs |
| `docs/` | Strategy, investor pitch, operations docs |
| `tools/calculator.html` | India profit calculator |
| `tools/research.html` | Product viability scorecard |
| `admin/` | Demo admin dashboard |

---

## Business Rules (Do Not Change Without User Approval)

- Free shipping: ₹999+
- Shipping fee: ₹99
- COD fee: ₹49, max order ₹2,500
- Prepaid discount: 5%, cap ₹100
- Return window: 7 days
- Currency: INR (₹), locale en-IN
- Target market: India Tier 1 & 2 cities

---

## How AI Should Behave

### As E-commerce Expert
- Give **India-specific** advice (COD, RTO, GST, Shiprocket, Razorpay)
- Prefer **actionable next steps** over generic e-commerce theory
- Be honest about MVP vs production gaps
- Reference `docs/` and `data/` files instead of inventing business facts

### As Developer
- Match existing code style in `app.js` and `index.css`
- Keep static site architecture unless user asks for backend
- Minimize scope — focused changes only
- Use `formatPrice()` and `STORE_CONFIG` for pricing logic

### As Documentation Assistant
- Update `docs/` when business facts change
- Keep investor pitch numbers clearly labelled as targets vs actuals
- Use simple language — user is learning e-commerce

---

## Invoke E-commerce Expert Skill (Cursor)

For deep business questions, use the project skill:

```
india-ecommerce-expert
```

Located at: `.cursor/skills/india-ecommerce-expert/SKILL.md`

---

## Common User Requests

| Request | Where to look / what to do |
|---------|---------------------------|
| "Review my strategy" | `docs/strategy-review.md` + update with new facts |
| "Investor pitch help" | `docs/investor-pitch.md` |
| "How does order flow work?" | `docs/product-operations.md` |
| "Where do I source X?" | `data/suppliers.json` |
| "Is this product profitable?" | `tools/calculator.html` |
| "Should I add this SKU?" | `tools/research.html` |
| "Connect payments" | Razorpay integration on checkout |
| "Go live checklist" | `docs/strategy-review.md` → 90-day plan |

---

## What NOT To Do

- Do not commit `.env` or API keys
- Do not present fake review data as real in investor materials
- Do not recommend selling electronics without BIS compliance research
- Do not force Shopify migration — present both paths
- Do not create git commits unless user asks

---

## Brand Voice

- Professional, innovative, premium and globally-minded
- "Intelligent Systems. Global Commerce." as the core identity
- Emphasize quality, technology, and smart solutions
- "Made in India" and global commerce positioning where relevant
- Emoji sparingly in customer-facing copy (✅ 🚀 — ok; not excessive)

---

*Shared across Antigravity, Codex, and Cursor agents working in E:\Projects\E-com*
