# Sri Anandha Jewelers

A responsive South Indian jewellery storefront built with React 19, TypeScript, Vite 8 and Tailwind CSS 4.

## Run in VS Code

Install Node.js 22.12 or newer. Open the **Nasscom project** folder in VS Code and run these commands in its terminal.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite, usually http://localhost:5173. No API key or environment file is required.

## Deploy on GitHub Pages

Use the **Nasscom project** folder contents as the root of a dedicated GitHub repository. Include the hidden `.github` folder, `public`, `src`, `scripts`, and the package lock file. Do not upload `node_modules`, `dist` or `test-results`.

1. Create a GitHub repository and upload the project contents to its `main` branch.
2. In the repository’s **Settings → Pages**, select **GitHub Actions** as the source.
3. Open **Actions** and run **Build and deploy to GitHub Pages**, or push a change to `main`.
4. Open the Pages URL shown in the deployment job.

The workflow checks TypeScript, validates image files, runs browser tests and builds the site before deployment. It sets the repository subdirectory automatically. Pull requests run the checks without deploying.

For a local production preview, run `npm run build` and `npm run preview`. To test a subdirectory build, set `VITE_BASE_PATH` to a path such as `/sri-anandha-jewelers/` before building and previewing.

GitHub Pages hosts the static storefront. Accounts, orders, coupons and newsletter interest currently use browser-local demonstration storage. Real payments, fulfilment and shared accounts require a backend.

## Checks

```sh
npm run lint
npm run build
npm run preview
```

Browser tests use the installed Google Chrome browser.

```sh
npm test -- --workers=1
```

The tests start Vite on port 5173 or reuse an existing server on that port. Set PLAYWRIGHT_BASE_URL to test a different running server.

## Features

- Cinematic homepage, nine interactive collection stories, editorial product layouts and craftsmanship features
- Responsive collection atlas, story navigation and a lazily loaded interactive 3D studio
- Search, category and subcategory filters, price, material, stone, occasion, collection and availability filters
- Sorting, grid and list views, and incremental loading
- Product details, size selection, quantity controls, related pieces and optional image galleries
- Shopping bag, wishlist, browser-local registration and sign-in, dashboard and order history
- Heritage quiz with a personal demonstration coupon and consistent discount and GST calculations
- Demonstration reservation checkout without payment processing
- On-demand Three.js studio with a rotatable gold and ruby ring study, zoom, reset and fullscreen
- Optional GLB or glTF product models, with a gallery fallback when no model is supplied
- Responsive layouts, reduced-motion support, lazy images, responsive WebP assets and locally bundled fonts
- The original architecture blueprint remains available in the footer

## Catalogue and images

The catalogue contains 385 entries. Twelve use the existing studio images. The other 373 use original 3D concept renders created for their product categories. These renders are not photographs of physical stock. The best-seller and new-arrival labels are sample selections.

Existing JPEGs are in `src/assets/images` and their responsive derivatives are in `src/assets/images/optimized`. Original product renders are organized by category under `public/images/jewellery`. Each has a front view, an angled view and a responsive 480px front image. The product gallery supports switching, zoom and fullscreen viewing.

The central mapping is `src/data/productImages.ts`. To regenerate the original renders, use Chrome and run `node scripts/render-assets.mjs --force`, followed by `python scripts/prepare_render_sizes.py` with Pillow installed. Run `node scripts/map-rendered-images.mjs` to regenerate the mapping. The renderer supports `--category`, `--start` and `--limit` for smaller batches.

Run `node scripts/validate-images.mjs` to check file existence, browser decoding, category folder mappings and duplicate image content. Results are saved to `IMAGE_VALIDATION_REPORT.json`. Category checks validate mapping structure. Named motifs and existing studio images still need human review.

To add a product, supply its fields in the catalogue and add its own licensed image URLs through `imageUrl` or `images`. Optional `imageSrcSet` supports responsive sources. Set `modelUrl` to a matching GLB or glTF asset to enable its 3D viewer. Keep product images and models aligned with the actual item.

## Before commercial launch

- Replace sample entries with verified inventory, prices, material and gemstone details, sizes and availability.
- Add verified contact and social details in src/data/brandConfig.ts. The journal signup currently saves interest locally and sends no emails.
- Confirm rights to the existing studio imagery. Replace concept renders with verified product photography and models when physical inventory is available.
- Configure a production account and order service with persistent storage. The current account, bag, wishlist, coupons and orders live in browser local storage and are intended for demonstrations.
- Integrate a payment provider and fulfilment service if real transactions are needed. The current checkout saves a local reservation only.
- Confirm applicable tax rules and business policies. The demonstration uses a fixed 3% GST calculation.

