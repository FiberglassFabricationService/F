# Fiberglass Fabrications Services (F.F.S) website

Static website (plain HTML, CSS and JavaScript). No build step, no backend. Works on GitHub Pages.

## Deploy on GitHub Pages
1. Create a new repository on GitHub (for example `ffs-website`).
2. Upload **all files and folders in this folder** to the repository root (`index.html` must be at the top level).
3. Go to **Settings > Pages**.
4. Under **Build and deployment**, set **Source** to *Deploy from a branch*, choose **main** and folder **/ (root)**, then **Save**.
5. After a minute your site is live at `https://YOUR-USERNAME.github.io/YOUR-REPO/`.
6. Replace `https://YOUR-USERNAME.github.io/YOUR-REPO/` with your real address in `sitemap.xml`, `robots.txt`, and the `og:image` / `twitter:image` tags (search the project for `YOUR-USERNAME`). Re-run the generator or find and replace across files.

## WhatsApp ordering
- The number is set **once** at the top of `js/main.js` (`WHATSAPP_NUMBER`, digits only).
- Every product and service lives in the `PRODUCTS` / `SERVICES` objects in `js/main.js`. Buttons use `class="wa-order" data-kind="product" data-id="..."` and read the name and brief from there.
- Clicking opens `https://wa.me/966544612978?text=...` with the pre-filled order message. The floating button sends a general enquiry. The contact form builds the message from its fields and opens WhatsApp; nothing is sent to a server.
- To add a product: add it to `PRODUCTS`, copy any file in `products/`, edit it, and add its card/link where you want it (see the comment in `js/main.js`).

## Things to replace before launch
- **Stats** on the home page: `data-count` values in `index.html` (only 30+ years is from your logo).
- **Images**: all pictures in `images/products/` and `images/slides/` are generated placeholders (SVG). Replace them with real photos, keeping the file names or updating the paths. Photos (`.jpg`) need the `src` changed in the HTML.
- **Projects, articles, client logo boxes, vision and mission text** are samples.
- Logo and favicon files are in `images/`.

## Structure
`index.html`, `services.html`, `products.html`, `markets.html`, `technology.html`, `projects.html`, `articles.html`, `about.html`, `contact.html`, `products/` (one page per product), `css/style.css`, `js/main.js`, `images/`, `sitemap.xml`, `robots.txt`.
