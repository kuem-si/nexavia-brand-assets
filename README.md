# Nexavia brand assets

Official, approved brand assets for **Nexavia** and its applications **Nexavia Enterprise** and **Nexavia Consumer** (working name). Identity release **v2.0.0**.

Start with the brand guidelines: [`guidelines/nexavia-brand-guidelines-1.6.0.pdf`](guidelines/nexavia-brand-guidelines-1.6.0.pdf) (also as offline HTML, which follows light or dark mode).

## Contents

| Folder | What is inside |
| --- | --- |
| `logo/master/` | The NEXAVIA logo and N icon as supplied: positive and negative, black and white, SVG and PNG |
| `logo/lockups/` | Enterprise and Consumer lockups: light, dark and mono; SVG, plus PNG at 120 and 480 px height |
| `app-icons/` | iOS (default, dark, tinted) and Android adaptive icon sources per app; `store/` has the 1024 px App Store and 512 px Google Play files |
| `web/` | Favicons, touch icon, web manifest and a `<head>` snippet per app; `devextreme/26.2.3/` and `leptonx-lite/6.0.0/` hold the Nexavia Enterprise web theme (see below) |
| `ui/` | Map markers (light, dark) and the Android notification icon resources |
| `tokens/` | Design tokens (including window size class breakpoints 600 / 840 / 1200): JSON, CSS custom properties, Kotlin (Compose), Swift with an Xcode colour catalogue, DevExtreme ThemeBuilder files |
| `illustrations/` | Ten spot illustrations per app, light and dark; `web/` versions take their colours from CSS custom properties |
| `templates/` | Covers (1920 × 1080), social posts and LinkedIn covers, GitHub images, PowerPoint deck and Word report templates with PDF exports, transactional e-mails (HTML and plain text); Slovenian, English and German |
| `print/` | Table flag, roll-up, A4 tent card (print-ready PDF) and 4K booth screen; `proofs/` has colour and greyscale proofs |
| `store/` | Store screenshot frames and 1200 × 630 link-preview images |

## Rules in short

- Use the logo files as they are. Do not redraw, recolour, stretch, outline or add effects. Below 20 px wordmark height, use the N icon.
- "Consumer" is a working name until the final app name is chosen. Write "Nexavia Consumer (working name)" in text; the lockup artwork keeps the plain descriptor.
- Every asset comes in light and dark. Use the version that matches the background.
- Accent colours identify the application. They never signal a status, such as an alert or an error.
- E-mail templates contain placeholders in `{{DOUBLE_BRACES}}`. The sending service fills them in. Host the logo PNGs from `logo/lockups/` and use their URLs.
- Print files are sRGB with the vector logo and embedded fonts. The print shop converts them to its colour profile and sends a proof before printing. The sizes are common defaults; if a print shop needs different ones, ask the brand owner for files to fit its template.
- Layouts switch at 600, 840 and 1200 px (dp on Android). Only overlays and dialogs cast a shadow, and it is the platform's own.
- All data in screenshots, templates and samples is synthetic.

## Web theme (DevExtreme 26.2.3, LeptonX Lite 6.0.0)

For the Nexavia Enterprise web app (ABP with LeptonX Lite and DevExtreme). Each folder fits exactly one version; never use it with another version.

| File | What it is |
| --- | --- |
| `web/devextreme/26.2.3/themebuilder/nexavia-enterprise-<mode>.json` | DevExtreme ThemeBuilder metadata (Generic base) for `light`, `dark`, `light-hc` and `dark-hc`. Compile it with `devextreme-themebuilder` 26.2.3, or import it into the DevExtreme ThemeBuilder. |
| `web/devextreme/26.2.3/nexavia-devextreme.css` | The Nexavia layer (`@layer nexavia`) on top of the compiled theme. Colours come from the custom properties in `tokens/nexavia.tokens.css`. Since v1.9.0 it includes the refinements found in the first ABP app (editor focus, grid focus, editor buttons, scrollbars, Scheduler, Chat and more), so an app needs no CSS of its own for them. |
| `web/devextreme/26.2.3/nexavia-dx-viz.js` | Theme and palettes for DevExtreme charts, gauges and maps (ES module, DevExtreme's public `registerTheme` / `registerPalette` API). Since v1.9.0 it also sets the chart geometry (rounded columns, horizontal grid, round legend markers). |
| `web/leptonx-lite/6.0.0/nexavia-leptonx-lite.css` | Maps the LeptonX Lite 6.0.0 and Bootstrap custom properties to the Nexavia tokens (`@layer shell`). |
| `web/leptonx-lite/6.0.0/nexavia-leptonx-lite-sidebar.css` | Since v2.0.0: the optional dark sidebar ("semi-dark"). With `<html data-nx-sidebar="dark">` the LeptonX Lite side menu uses the Dark token values (Dark high contrast when high contrast is on), while the top bar and content stay Light. Load it after the tokens. Generated from the tokens. |

The compiled DevExtreme CSS and DevExtreme's icon font are not included: they are part of DevExtreme, which needs a DevExpress licence. Load order: `@layer shell, dx, nexavia, overrides;`, then the tokens, the compiled theme in `dx`, then `nexavia-devextreme.css`. Only Nexavia Enterprise has a DevExtreme theme so far.

## Release

`release.json` names the identity release this export was built from and the SHA-256 of every file; `MANIFEST.sha256` lists the same files for `sha256sum -c`.

## Typeface

All assets use **Schibsted Grotesk**, licensed under the SIL Open Font License 1.1. The font files are not included here. Get them from Google Fonts. Install the font before editing the Office templates.

## Rights

The NEXAVIA name, logo, N icon and lockups belong to KUEM, all rights reserved. They may be used only to refer to Nexavia products, and only as described in the brand guidelines. The other assets in this repository are provided for producing Nexavia communication and products. Reuse for unrelated brands is not permitted.

No third-party icon files are included.

`MANIFEST.sha256` lists every file with its checksum.
