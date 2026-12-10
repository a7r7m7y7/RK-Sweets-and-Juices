# RK Sweets & Juices website

A responsive, static website built with HTML, CSS and vanilla JavaScript. It is ready to test locally and publish with GitHub Pages.

## Files
- `index.html` — page structure and content
- `styles.css` — responsive visual design
- `script.js` — catalogue search/filter, branch selector and WhatsApp links

## Run locally
Open `index.html` in a modern browser. No build tools or dependencies are required.

## Publish with GitHub Pages
1. Create a GitHub repository (for example, `rk-sweets-juices`).
2. Upload `index.html`, `styles.css`, `script.js` and this README to the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. Wait for GitHub Pages to publish and copy the generated website URL.

## Confirm before publishing
- The five branch areas and WhatsApp numbers are based on the details supplied for this project.
- Exact street addresses, opening hours and a business history were not supplied, so the site does not invent them.
- Every catalogue item is marked **Contact branch (శాఖను సంప్రదించండి)**.
- The listed products were supplied as the catalogue, but the exact packaged-food and juice varieties were not supplied. Those are represented as broad category entries rather than invented flavours/items.
- Cake enquiries state that custom cakes should be ordered at least one day in advance.
- Telugu labels are transliterations/common Telugu forms for convenience. Please have the business owner review spelling and preferred wording before final submission.
- Add the original business logo and genuine business/product photographs to the `assets` folder when those files are available. The current build uses a CSS illustration, not stock photography.

## WhatsApp behaviour
Selecting a branch updates the main WhatsApp enquiry destination. Branch cards open that branch's WhatsApp number. The cake enquiry form builds a prefilled message containing the submitted details and selected branch. WhatsApp opens in a new tab; the customer reviews and sends the message themselves.
