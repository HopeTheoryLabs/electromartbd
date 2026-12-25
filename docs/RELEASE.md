# Release, privacy and recovery

## Preview checklist

1. Run the rebuild and smoke tests from the README. Review the generated diff. Confirm no private records, live forms, account keys or unapproved claims. Only the public demo page belongs in hosting output.
2. Test at 320, 390, 560, 768 and desktop widths. Verify keyboard navigation, dialog focus and Escape, Bangla shaping, zoom, low bandwidth, no clipped labels and no page-wide horizontal scrolling. Tabs may scroll independently.
3. Check all kit variants in the specification, favourites, search sorting, the empty cart and both delivery areas. Test a blank fee, zero, invalid negative and a positive fee. Review copied text and clipboard-denied fallback. Check that closing a drawer leaves the basket intact.
4. Publish to a preview URL. Confirm anonymous load and no automatic messages. Capture the release identifier and approved version. Retain the earlier build. Revert by restoring its static HTML as a new release and repeating smoke checks.

## Production readiness

- Require independent hardware approval and real product photographs. Technician must check the selected power input under load, test a missing sensor signal, confirm safe stop and review exact software and wiring. Never use the concept image as a wiring reference. See [Uno Rev3 SMD](https://store.arduino.cc/products/arduino-uno-rev3-smd).
- Verify operator identity, Bangla policies, seller DBID where required, tax, fulfilment and warranties with local advisers. [Official DBID instructions](https://dbid.gov.bd/application-info). Remove demo fee input only when an authoritative delivery service is ready.
- Limit customer data to fulfilment needs. Define notice, purpose, access, retention and deletion. Keep private orders away from analytics, preview environments and source control. Apply HTTPS, secure session cookies, admin multifactor authentication, server validation, rate limits and a restrictive content policy after removing inline handlers.
- Test redirects, canonical links and product structured data. Ensure test environments remain out of the search index. Proposed mobile targets at the 75th percentile are LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1. [Web Vitals definitions](https://web.dev/articles/vitals). Treat missing field data as unknown.
- Require the store owner and engineer to approve a staging order and cancellation, refund, stock and backup restore exercise. Keep a second maintainer and an owner-controlled recovery channel.

## Live incident procedure

If payment totals diverge, inventory goes negative, customer details leak or a build poses a safety risk, disable affected order entry and pause promotions. Notify the shop owner and responsible engineer. Isolate the revision, preserve restricted logs, identify impacted orders and reconcile stock and payments before reopening. Restore the known good application independently of new orders. Never overwrite paid orders with an old database. Assess legal notices with local counsel, record the incident and retest the failure case.
