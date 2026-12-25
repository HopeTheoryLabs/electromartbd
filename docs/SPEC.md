# Product specification and technical design

## Customer journey and acceptance criteria

| Screen | Required behaviour | Acceptance example |
| --- | --- | --- |
| Catalogue | Match name, category and slug. Support ascending and descending base price, category filters, reset and empty results. | Search RFID, clear it and expand to exactly 49 distinct listings. |
| Saved parts | Toggle one item per base listing, show a count and open details. | Saving twice removes the item. Reload starts a fresh session. |
| Kit selection | Recalculate the price and contents in one view. Show English and Bangla option labels and price. Keep variants separate. | Robot 1,550 or 2,000. Reader 350 or 850. Only the higher option includes the Uno. |
| Project planner | Show the five listed distance meter components. Uncheck owned parts. Disable the bundle action if nothing remains. | 520 + 110 + 270 + 160 + 85 = 1,145. Excluding the board leaves 625. |
| Cart | Change quantity, remove at zero, separate item total from delivery. | A missing fee offers a quote. Entering 88 as a test fee for the 625 basket yields 713. Changing area must not reuse that fee. |
| Enquiry | Preview and copy a request locally. | Nothing leaves the device automatically. No false payment or order confirmation. |
| Safety | Distinguish unknowns from inclusions. Block the demo add action for the recycled cell. | Review the kit warnings, unlisted parts and guide differences. |

## Current implementation

The generated page has inline styles, images and a single script. Catalog fields are i (stable position), n (published name), u (shop path), p (whole BDT), cat (source category), s (source status), box, detail and list. Categories used for browsing are assigned in app.js. Indices 47 and 48 have separate Uno variants 50 and 49. Index changes must update the group assignments, projects, gallery, warnings and regression fixtures together. Only reviewed, trusted public text belongs in this build. The demo has no backend, server sessions, analytics or editable accounts.

## Proposed production system

Keep the existing domain and working guest checkout. Inventory the actual hosting, source, backups and data model first. Prefer adapting the current stack if the operator can maintain it. Connect a versioned product service and relational database only after access and scope approval.

1. Product and Variant use stable SKU keys. Each variant references a bilingual description, currency, price revision and component list with quantities. Each guide references tested revisions, prerequisites, technician and sign-off date.
2. Stock movements record receipt, reservation, release, sale or return. Reserve component units atomically across kits and loose sales. Reject a second buyer for the last unit. Release holds on cancellation or expiry. Quarantine returned electronics until inspected.
3. A quote endpoint accepts SKU, quantity and area. Return item subtotal, charge, expiry and eligible payment methods. Unknown shipping produces a quote request only. Reconfirm changed prices with the buyer.
4. Order creation revalidates the quote, inventory and delivery on the server. Use a unique retry key to prevent duplicate orders. Record the selected variant, item prices, terms and payment state. Display a reference. Separate pending, confirmed, dispatched, delivered, failed, cancelled and refunded states.
5. Keep payment state separate. Verify payment events server-side using the provider’s documented integration. Reconcile courier receipts and returns daily. Do not trust screenshots. Avoid storing card data.
6. Give catalogue editors, fulfilment staff and finance separate permissions. Keep an audit trail of price edits, refunds and inventory corrections. Redact identifiers from logs. Keep any service secrets in the hosting provider’s secret manager.

## Product evidence

[Shop](https://electromartbd.bd/shop) · [Robot](https://electromartbd.bd/obstacle-avoiding-robot-kit-bd) · [RFID](https://electromartbd.bd/rfid-attendance-kit-bd) · [Distance meter](https://electromartbd.bd/arduino-ultrasonic-distance-meter-tutorial) · [Checkout](https://electromartbd.bd/checkout). Live claims, delivery fees, identity, warranties, chip type and certification require owner confirmation.
