# Storefront preview (branch `storefront-preview`, local only, not pushed)

Page: `shop.html` (noindex, PREVIEW banner). Linked only from the nav on this branch ("Storefront (preview)").

## Stripe (Elf Elmers Workshop, acct_1UeiOrDxE5huAmQh, livemode)

Write access worked on 2026-12-02 after Tory reapproved permissions. Automatic tax is off (no CA seller's permit yet). Prices have `tax_behavior: exclusive` so Stripe Tax can be added later by activating the links and setting `automatic_tax.enabled=true` (plus a CA tax registration). No shipping rate is attached; checkout collects a US address only (shipping $0 until a rate is added).

Payment Links cannot be created against inactive products or prices, so those were briefly activated, the links were created, then products, prices and links were all set back to inactive. Links also needed `payment_method_types: ["card"]` because the Dashboard had no payment methods enabled.

| Item | Price | Product | Price ID | Payment Link | URL | State |
|---|---|---|---|---|---|---|
| Good Deed Coin: Single Random | $7.99 | prod_VjcJ6O33luvIOv | price_1Ui95UDxE5huAmQhqHdpnAz1 | plink_1Ui96GDxE5huAmQhIp9LKyXK | https://buy.stripe.com/28E9AT3he94C9P34UpeZ200 | product, price and link all inactive |
| Stocking Stuffer 3-Pack | $12.99 | prod_VjcKrYz9TKAd2n | price_1Ui95VDxE5huAmQhHnkFJ1ma | plink_1Ui96MDxE5huAmQhFGAByMtV | https://buy.stripe.com/fZuaEX8By4Om6CRdqVeZ201 | product, price and link all inactive |
| Patrol Pack 5-Pack | $19.99 | prod_VjcK36GoR92V62 | price_1Ui95WDxE5huAmQhxcBVlqXg | plink_1Ui96NDxE5huAmQhXsNF5OR2 | https://buy.stripe.com/6oU7sL6tqa8G2mB86BeZ202 | product, price and link all inactive |

Complete Workshop Set ($39.99) is Coming Soon only; no Stripe objects.

To go live later: activate the 3 products, 3 prices and 3 Payment Links, add a shipping rate if Tory wants one, and only then push/deploy after Tory approves the page.


## Shipping (2026-12-04, not attached yet)

Tory chose $8 flat USPS Ground Advantage on the Single and 3-pack, and free shipping on the 5-pack. Tax stays off.

The Stripe connector's OpenAPI (2026-09-30.preview) does not include create/list shipping rate operations (`PostShippingRates` is not available). Public Stripe docs still have POST /v1/shipping_rates, but this connector cannot call it. Existing Payment Links were left unchanged and inactive, with empty `shipping_options`. Checkout would still charge $0 shipping if the links were activated today.

Planned rates (to create once the API is available):
- USPS Ground Advantage, fixed_amount 800 usd, tax_behavior exclusive, delivery estimate 3–5 business days, for plink_1Ui96GDxE5huAmQhIp9LKyXK and plink_1Ui96MDxE5huAmQhFGAByMtV
- Free USPS Ground Advantage, fixed_amount 0, for plink_1Ui96NDxE5huAmQhXsNF5OR2


## Shipping rates attached (2026-12-04)

Updated existing Payment Links in place (no new URLs). All remain inactive. Tax off.

- USPS Ground Advantage $8.00: `shr_1Uj9gPDxE5huAmQhz5xEulvk` on Single `plink_1Ui96GDxE5huAmQhIp9LKyXK` (shipping_amount 800) and 3-pack `plink_1Ui96MDxE5huAmQhFGAByMtV` (shipping_amount 800)
- Free USPS Ground Advantage $0.00: `shr_1Uj9gbDxE5huAmQhtufxpXC1` on 5-pack `plink_1Ui96NDxE5huAmQhXsNF5OR2` (shipping_amount 0)
