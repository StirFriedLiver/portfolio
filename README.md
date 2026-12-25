# StirFriedLiver — Andrew Chen

A static, responsive portfolio migrated from Andrew's existing stirfriedliver.com website. All artwork is stored locally in this project; the site does not use Wix, a CMS, analytics, or any external JavaScript. Artwork remains Andrew Chen's property (all rights reserved). The image files are optimized web copies, not the archival originals.

## Preview locally

Open index.html in a browser, or from this folder run:

    python -m http.server 8000

Then visit http://localhost:8000. A local server is optional; the links also work when you open the extracted index.html directly.

## Deploy with GitHub Pages

1. Create a new public GitHub repository named YOUR-GITHUB-USERNAME.github.io for a personal site, or choose any new repository name for a project site.
2. Upload the **contents** of this folder (not the outer folder) into the repository root, including .nojekyll, index.html, style.css, script.js, assets/ and the page folders.
3. Under Settings → Pages, set Source to "Deploy from a branch", select main and /(root), then Save.
4. Open the published URL displayed in Pages settings after deployment completes.

Do not add a CNAME or alter the DNS of stirfriedliver.com until the new site is tested and you have decided to switch away from your current host.

## Editing your website

- Home page: index.html.
- Shared visual design: style.css.
- Mobile menu, gallery lightbox and comic reader behavior: script.js.
- Each collection has its own folder containing index.html.
- Artwork is in assets/; filenames indicate collection and page numbers. The -thumb versions are lightweight thumbnails.
- To add a page, duplicate the appropriate folder, then change its title, image file paths and navigation. Use ../ for links from a subfolder to the root.

No build step is required.
