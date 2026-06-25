# Tinyexports Reference — Quick Decision Trees

## Should I add this product?

```
Score on tools/research.html (10 factors × 10 = 100)
        ↓
Score ≥ 60? ──No──→ Skip or research more
        │
       Yes
        ↓
Run tools/calculator.html
        ↓
Net margin ≥ 20%? ──No──→ Negotiate cost or skip
        │
       Yes
        ↓
Order sample → QC pass? ──No──→ Find alternate supplier
        │
       Yes
        ↓
Add to catalog
```

## Shopify or stay custom?

```
Need first sale within 2 weeks?
        │
       Yes → Shopify India + Razorpay + Shiprocket apps
        │
       No → Have dev capacity?
              │
             Yes → Custom + Razorpay API + Supabase orders
              │
             No → Shopify
```

## COD order received — what now?

1. Open order in admin within 2 hours
2. WhatsApp customer: confirm address + items + total
3. If confirmed → pick, pack, Shiprocket AWB
4. If no reply in 24h → cancel, release stock
5. After delivery → reconcile COD in Shiprocket dashboard

## Prepaid order received — what now?

1. Verify payment in Razorpay (status = captured)
2. If failed/pending → send payment link, don't ship
3. If captured → pick, pack, ship within 48h
4. Send tracking on WhatsApp

## Investor meeting prep

- [ ] Replace [TBD] in `docs/investor-pitch.md`
- [ ] Label all metrics: actual vs target
- [ ] Demo live store (deployed URL or local)
- [ ] Show profit calculator with real SKU costs
- [ ] Honest stage: "Pre-revenue MVP" or "X orders, ₹Y revenue"
- [ ] Know your ask: bootstrap vs ₹25–50L seed

## Monthly ops rhythm

| When | Task |
|------|------|
| Daily | Confirm COD orders, reply WhatsApp, dispatch paid orders |
| Weekly | Reconcile Razorpay + Shiprocket COD, check RTO pincodes |
| Bi-weekly | Restock SKUs below 20% inventory |
| Monthly | Review CAC, margin by SKU, drop worst performers |
| Quarterly | Update investor metrics, expand catalog 3–5 SKUs |
