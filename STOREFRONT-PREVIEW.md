# Storefront preview (branch `storefront-preview`, local only, not pushed)

Page: `shop.html` (noindex, PREVIEW banner). Linked only from the nav on this branch ("Storefront (preview)").

## Stripe status (checked 2026-12-01)
- user-Stripe connector sees one LIVE account: Elf Elmers Workshop (acct_1UeiOrDxE5huAmQh). No products exist.
- Read works. Write does NOT: creating an inactive product failed with "sign-in did not grant a permission". Nothing was created.
- Coin Buy buttons are placeholders (`data-checkout="PENDING_STRIPE_PAYMENT_LINK"`); they only show a "preview, nothing charged" message.

## Needed from Tory to wire checkout
1. Reconnect Stripe to Grok Bot and approve every permission on the consent screen (write access).
2. Say whether to collect sales tax (Stripe Tax) on coin sales.
3. Approve prices ($7.99 / $12.99 / $19.99; Workshop Set $39.99 stays Coming soon).
Then: create inactive Products + Prices, one Payment Link per coin item (US shipping address, shipping rate), keep deactivated until Tory approves, paste URLs into the buttons.

## Notes
- Fourthwall cards are the 7 products public on elf-elmer-shop.fourthwall.com on 2026-12-01. Hidden/draft Fourthwall products are not visible from the public site and are not shown.
- Printful snapbacks: nothing is live. Cards are "Coming soon", no price, no link, images are AI concept renders (labelled).
