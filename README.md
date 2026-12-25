# ElectroMartBD storefront concept

[Open the public demo](https://electromartbd-maker-preview.reliablebuttercup16.chatgpt.site) · 25 December 2026 · Hope Theory Labs

A student can start with a project, see what a kit contains, remove parts they already own and prepare a request for a delivered price. Prices are in Bangladeshi taka. The demo cannot place orders, take payments or send messages. A refresh clears the cart, saved parts and fee examples.

## Run and verify

Open index.html in a current browser. It runs offline except for links to the shop. To update the demo, edit the sources, then run the following from the repository root with Python 3.10+ and Node 20+. No package installation, account or runtime secret is needed.

```sh
python3 build.py
node tests/smoke.mjs
git diff --exit-code -- index.html
```

The last command checks a clean rebuild. After intentional edits review the changed HTML and commit it alongside the sources. Deploy only index.html to the static preview. Changes in this project do not update the merchant’s live website. There is no automatic deployment from GitHub.

## Maintainer map

- [Product specification](docs/SPEC.md) covers screens, business rules, data and acceptance checks.
- [Delivery roadmap](docs/ROADMAP.md) names owners, dependencies and launch criteria.
- [Release runbook](docs/RELEASE.md) covers test cases, deployment, data protection and recovery.
- [Visual system](docs/DESIGN.md) covers identity, product imagery and interaction.
- src/shell.html, theme.css, app.js and products.json are the editable inputs. assets contains two generated illustrations and proposed brand artwork.
- build.py builds a standalone UTF-8 page. The regression suite runs the rendered script in Node with a minimal mock document. It does not simulate a real browser or test hardware.

## Boundaries

The 49 public listings were captured on 25 December 2026. Availability labels describe the website at review time. Confirm physical stock, listing rights, photos, product claims, guide safety and fee rules before any sale. The proposed identity requires owner approval and trademark review. No permission to redistribute third-party brands, copy or catalogue data is implied. Keep the repository private. The public concept contains no confidential transaction plans.

For a repository backup, extract the supplied ZIP or clone the Git bundle with `git clone ElectroMartBD.bundle electromartbd`. Use demo-v1 for the original and demo-v2 for the updated design.
