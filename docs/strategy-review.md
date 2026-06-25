# Tinyexports Strategy Review

**Reviewer role:** India D2C E-commerce Expert  
**Brand:** Tinyexports — Sustainable lifestyle D2C  
**Date:** June 2025  
**Stage:** Pre-launch MVP (prototype storefront built)

---

## Executive Summary

Tinyexports has a **strong brand positioning** in a growing Indian market. Your storefront, product curation, and internal tools (profit calculator, research scorecard) are ahead of most first-time founders. However, the business is **not yet operationally live** — orders, payments, and logistics are simulated. Before pitching investors or running ads, you need to close the gap between a beautiful demo and a working business.

**Overall score: 6.5 / 10** (strong foundation, execution gaps)

| Dimension | Score | Verdict |
|-----------|-------|---------|
| Brand & niche | 8/10 | Clear, differentiated, India-relevant |
| Product selection | 7/10 | Good mix; a few SKUs need margin/legal review |
| Storefront UX | 8/10 | Professional; comparable to early-stage D2C |
| Unit economics | 6/10 | Viable on paper; marketing cost assumptions need testing |
| Operations readiness | 3/10 | No live payments, shipping, or inventory system |
| Legal/compliance | 4/10 | Policy pages exist; GST/entity not confirmed |
| Go-to-market plan | 5/10 | Implicit only — needs explicit channel strategy |
| Investor readiness | 5/10 | Story is good; traction metrics missing |

---

## What's Working Well

### 1. Niche selection is smart for India

Sustainable / eco-friendly D2C is growing. Competitors like Brown Living, Amala Earth, and Bare Necessities prove demand exists. Your price band (₹449–₹2,999) fits urban India impulse + gift buying.

### 2. Product mix is balanced

| Category | SKUs | Role |
|----------|------|------|
| Kitchen | 4 | Repeat purchase, low return risk |
| Home Decor | 3 | Instagram-friendly, higher AOV |
| Office | 3 | WFH trend, premium pricing |
| Lifestyle | 2 | Anchor products (bottle, yoga mat) |

**Hero products to lead marketing:** Beeswax wraps (low cost, high margin), Bamboo cutlery (gift-friendly), Loofah 6-pack (cart add-on).

### 3. India-specific store logic is already built

Your checkout already handles realities Indian customers expect:

- Free shipping above ₹999
- COD with ₹49 fee and ₹2,500 cap (smart — limits RTO exposure)
- 5% prepaid discount (nudges UPI payment)
- Pincode validation
- WhatsApp confirmation flow for COD

### 4. Founder tools show discipline

The profit calculator accounts for GST, gateway fees, marketing, and RTO — most beginners ignore these. The research scorecard forces data-driven SKU decisions.

---

## Critical Gaps (Fix Before Launch)

### Gap 1: Demo data presented as real social proof

**Problem:** Product ratings (4.3–4.9) and review counts (145–892) are placeholder data. Investors and customers will notice once you go live.

**Fix:**
- Launch with zero reviews + "Be the first to review" OR seed with beta tester reviews only
- Add disclaimer in admin: "Demo metrics — replace before launch"
- Use Judge.me or similar post-launch

**Priority:** 🔴 Critical

---

### Gap 2: No live payment or order fulfillment

**Problem:** Orders save to `localStorage` only. No money moves. No courier is booked.

**Fix (choose one path):**

| Path | Time | Cost | Best for |
|------|------|------|----------|
| **A: Shopify India** | 1–2 weeks | ₹1,994+/mo + apps | Fastest to revenue, less coding |
| **B: Custom + Razorpay + Shiprocket** | 4–6 weeks | Dev time + ₹0 platform fee | Full control, this codebase |

**Recommendation:** If your goal is **business first, tech second** → Shopify. If you want to **learn and own the stack** → integrate Razorpay into this repo.

**Priority:** 🔴 Critical

---

### Gap 3: Supplier relationships not confirmed

**Problem:** `suppliers.json` maps estimated costs and regions, but you haven't documented confirmed supplier names, contracts, or sample QC results.

**Fix:**
1. Pick 5 launch SKUs (not all 12)
2. Order samples from 2 suppliers each via IndiaMART
3. Fill in actual supplier name, MOQ, and landed cost in `suppliers.json`
4. Run profit calculator with **real** costs

**Priority:** 🔴 Critical

---

### Gap 4: Legal entity and GST

**Problem:** You cannot legally collect payments or issue invoices without GST registration (for most product categories at your price points).

**Fix:**
1. Register Proprietorship or LLP (Proprietorship is fastest for solo founder)
2. Apply GST registration (typically 3–7 working days with consultant)
3. Open current account
4. Complete Razorpay KYC with business documents

**Priority:** 🔴 Critical

---

### Gap 5: Electronics SKU compliance (Product #6)

**Problem:** Bamboo Wireless Charging Pad requires **BIS certification** for electronics sold in India. Selling without it risks marketplace delisting, customer safety issues, and legal exposure.

**Fix:** Either obtain BIS-compliant stock from importer OR **remove from launch catalog** until compliant.

**Priority:** 🔴 Critical for that SKU

---

## Product-Level Review

Run your calculator on each SKU. Summary based on estimated costs in `suppliers.json`:

| Product | Sell Price | Est. Cost | Est. Margin | Launch? |
|---------|-----------|-----------|-------------|---------|
| Loofah 6-pack | ₹449 | ₹120 | ~45%* | ✅ Hero add-on |
| Beeswax wraps | ₹799 | ₹220 | ~40%* | ✅ Repeat SKU |
| Bamboo cutlery | ₹899 | ₹280 | ~38%* | ✅ Gift leader |
| Coconut bowls | ₹1,199 | ₹380 | ~35%* | ✅ Story SKU |
| Glass bottle | ₹1,299 | ₹450 | ~32%* | ⚠️ Breakage risk |
| Macramé hanging | ₹1,599 | ₹420 | ~38%* | ✅ Instagram SKU |
| Wireless charger | ₹1,499 | ₹550 | ~30%* | ❌ Hold — BIS |
| Desk organizer | ₹1,799 | ₹650 | ~33%* | ✅ Premium office |
| Terrarium | ₹1,899 | ₹720 | ~30%* | ⚠️ Fragile shipping |
| Laptop stand | ₹2,199 | ₹780 | ~35%* | ✅ WFH demand |
| Sabai baskets | ₹1,399 | ₹420 | ~38%* | ✅ Artisan story |
| Cork yoga mat | ₹2,999 | ₹1,200 | ~28%* | ⚠️ Heavy, low margin |

*After estimated shipping, packaging, GST, gateway, marketing ₹100, 5% RTO — verify in `tools/calculator.html`

**Launch catalog recommendation:** Start with **8 SKUs**, exclude wireless charger and optionally terrarium/yoga mat until ops are smooth.

---

## Business Model Recommendation

### Phase 1 (Month 1–3): Validate — "Lean D2C"

- **Model:** Buy inventory for 5–8 SKUs (₹50K–₹1L initial stock)
- **Channels:** Instagram Reels + WhatsApp + Google Shopping
- **Target:** 50–100 orders/month
- **Warehouse:** Home/garage or small Delhi NCR space
- **Goal:** Prove unit economics, RTO rate, and repeat purchase

### Phase 2 (Month 4–6): Scale — "Brand D2C"

- Expand to 20 SKUs
- Hire part-time ops + customer support
- Influencer seeding (micro-influencers, ₹5K–₹15K per reel)
- Email/WhatsApp retention flows

### Phase 3 (Month 7–12): Expand — "Tinyexports Plus"

- Subscription eco-box (quarterly)
- Corporate gifting B2B channel
- Optional: Amazon.in presence for discovery (protect brand on own site)

**Do NOT start as a marketplace.** Curated D2C with your brand on the box builds trust and margins. Marketplace comes later.

---

## Go-To-Market Strategy (India)

### Channel priority

| Priority | Channel | Why | Budget (Month 1) |
|----------|---------|-----|------------------|
| 1 | Instagram Reels + WhatsApp | Visual products, Indian discovery | ₹15K–₹25K |
| 2 | Google Shopping | High intent "buy bamboo cutlery" | ₹10K–₹15K |
| 3 | Influencer seeding | Trust for new brand | ₹10K (product + fee) |
| 4 | SEO / content | Long-term; start blog early | Time, not cash |

### COD vs Prepaid strategy

Your current rules are good. Additional recommendations:

- **WhatsApp-verify every COD order** before dispatch (reduces RTO 20–40%)
- **Cap COD at ₹2,500** — already done ✅
- **Offer prepaid discount** — already done ✅
- Block COD for pincodes with >15% RTO (Shiprocket provides this data)

### Customer acquisition target

- **CAC goal:** Under ₹250 per order in Month 1–3
- If CAC > ₹350, pause ads and fix creative/landing page/offer
- Bundle offers: "Kitchen Zero-Waste Kit" at ₹1,999 (cutlery + wraps + loofah)

---

## Competitive Landscape

| Competitor | Positioning | Your edge |
|------------|-------------|-----------|
| Brown Living | Premium eco marketplace | You: tighter curation, better UX, founder story |
| Amala Earth | Large catalog | You: niche focus, faster, more personal |
| Amazon "eco" search | Price race to bottom | You: brand trust, unboxing, artisan stories |
| Flipkart | Mass market | You: don't compete here early |

**Moat to build:** Artisan partnerships + content (Reels showing Kerala/Odisha sourcing) + repeat SKUs (wraps, loofah).

---

## Technology Decision: Shopify vs Custom

You asked about **Shopify partners**. Here is the honest comparison:

### Shopify India (Recommended if speed > control)

**Pros:** Payments, apps, mobile checkout, trust badges, less code  
**Cons:** ₹1,994+/month, transaction fees, less custom design freedom  
**Your Shopify stack:** See `data/suppliers.json` → `shopifyStack.apps`

### Keep this custom repo (Recommended if learning > speed)

**Pros:** Zero platform fee, full design ownership, portfolio asset  
**Cons:** You must build Razorpay, Shiprocket, email, analytics integrations  
**Next dev tasks:** Backend API, Razorpay webhook, order DB, admin sync

**Expert recommendation:** Launch on **Shopify in 2 weeks** to get first 100 real orders and revenue proof. Rebuild custom storefront in parallel if desired. Investors care about **orders and retention**, not your tech stack.

---

## Revised 90-Day Action Plan

### Days 1–14: Legal + Samples
- [ ] Register business entity
- [ ] Apply GST
- [ ] Order samples for 5 hero SKUs
- [ ] Open Razorpay + Shiprocket accounts
- [ ] Replace demo WhatsApp number

### Days 15–30: Soft Launch
- [ ] List 5–8 SKUs with real photos
- [ ] Connect payments + shipping
- [ ] Ship 10 orders to friends/family (beta)
- [ ] Collect 10 real reviews
- [ ] Measure RTO, margin, delivery time

### Days 31–60: Paid Acquisition Test
- [ ] Run ₹500/day Meta ads for 7 days
- [ ] Measure CAC, conversion rate, AOV
- [ ] Launch "Kitchen Kit" bundle
- [ ] Start Instagram Reels (3/week minimum)

### Days 61–90: Investor-Ready Metrics
- [ ] Target: 100+ orders, ₹1.2L+ revenue
- [ ] Document: CAC, LTV estimate, margin, RTO %
- [ ] Update investor pitch with real numbers
- [ ] Decide seed raise vs bootstrap

---

## Risk Register

| Risk | Impact | Mitigation |
|------|--------|------------|
| High RTO on COD | Margin erosion | WhatsApp verify, prepaid discount, pincode blocking |
| Supplier quality variance | Returns, bad reviews | Sample QC, 2 backup suppliers per SKU |
| Fragile product breakage | Refunds | Better packaging, exclude until tested |
| Cash flow (inventory upfront) | Stockouts | Start with 5 SKUs, reorder on 50% sold |
| Copycat competitors | Price pressure | Brand story, artisan exclusives, content moat |

---

## Final Verdict

**Tinyexports is a viable India D2C business** with the right execution sequence. Your biggest mistake would be spending more time polishing the website before getting 10 real paying customers. Your biggest strength is the combination of brand clarity, India-specific checkout logic, and founder tools that show you understand unit economics.

**Do this week:** Register GST, order 3 product samples, pick Shopify vs Razorpay path, and set a **launch date within 30 days**.

---

*See also: [Investor Pitch](./investor-pitch.md) · [Product Operations](./product-operations.md) · [Suppliers](../data/suppliers.json)*
