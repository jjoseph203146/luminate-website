# Previous logo files

Byte-for-byte copies of the logo and icon files that were in use before the V2 Blue Hour swap. The originals are still at their old paths, except `brand_assets/og-image.png`, which was replaced in place so existing social tags keep working. This folder is the copy to restore from.

To switch back, copy each file onto its original path and restore the references below (or revert the swap commit).

| Backup | Original path | Where it was referenced |
| --- | --- | --- |
| `luminatelogo1.webp` | `brand_assets/luminatelogo1.webp` | Header mark (36px, next to the text wordmark “LUMINATE”) and footer mark (32px, next to the smaller text wordmark) on `index.html`, `404.html`, `portal.html`, `portfolio/index.html`, `pricing/index.html`, `privacy/index.html`, `terms/index.html`, `contact/index.html`, `web-design-augusta-ga/index.html`, `contractor-website-design-augusta-ga/index.html`, `case-studies/index.html`, and each case study under `case-studies/`. Also the home contact circle (`index.html`, 128px) and the portal card (`portal.html`, 64px). |
| `luminatelogo1.png` | `brand_assets/luminatelogo1.png` | JSON-LD `logo` URL (`https://luminatewebdesign.com/brand_assets/luminatelogo1.png`) on every page listed above. |
| `og-image.png` | `brand_assets/og-image.png` | `og:image`, `twitter:image`, and JSON-LD `image` on those same pages. The live path is unchanged. |
| `favicon.svg` | `images/favicon.svg` | `<link rel="icon" href="/images/favicon.svg" type="image/svg+xml">` on those same pages. |
| `favicon-180.png` | `images/favicon-180.png` | Both icons in `manifest.json` (`images/favicon-180.png`, 180×180, `any` and `maskable`). |

`images/logo-mark.jpg` is an older L tile. Nothing in the site referenced it, so it was left where it is and not copied here.

The giant footer “LUMINATE” wordmark is HTML text, not an image. It was not part of this backup.

## V2 horizontal lockup (2026-12-03)

`v2-horizontal-2026-12-03/` is a byte copy of the horizontal ivory lockup that replaced the files above, before the header changed to the A-beside-LUMINATE lockup.

| Backup | Original path | Where it was referenced |
| --- | --- | --- |
| `v2-horizontal-2026-12-03/luminate-horizontal-ivory.svg` | `brand_assets/luminate-horizontal-ivory.svg` | Header (36px tall) and footer (32px tall) on the same pages, the home contact circle, and the portal card. |
| `v2-horizontal-2026-12-03/luminate-horizontal-ivory.png` | `brand_assets/luminate-horizontal-ivory.png` | JSON-LD `logo` URL on those pages. |

Those two files are still in `brand_assets/` as well. To put that horizontal lockup back, point the header, footer, contact circle, portal, and JSON-LD `logo` at them again.

## Blue Hour square favicon (2026-12-03)

`blue-hour-square-favicon-2026-12-03/` is a byte copy of the root tab-icon set that was live before the favicon changed to the transparent faceted silver A (the same mark as `brand_assets/mark-header.svg`). The archived `favicon.svg`, `favicon.ico`, and 16/32/48 PNGs are the navy rounded square with a flat A. `apple-touch-icon-180.png` is the faceted silver A on a solid navy plate. `manifest.json` is the manifest that pointed both the `any` and `maskable` icons at that 180 plate.

| Backup | Original path |
| --- | --- |
| `favicon.svg` | `/favicon.svg` |
| `favicon.ico` | `/favicon.ico` |
| `favicon-16.png` | `/favicon-16.png` |
| `favicon-32.png` | `/favicon-32.png` |
| `favicon-48.png` | `/favicon-48.png` |
| `apple-touch-icon-180.png` | `/apple-touch-icon-180.png` |
| `manifest.json` | `/manifest.json` |

To restore that set, copy those files back onto the root paths above.
