# Mohammed Ragab — Data Analyst Portfolio

A responsive, bilingual (EN/AR) static portfolio website for **Mohammed Ragab**, an entry-level Data Analyst.

## Run Locally

Since this is a pure static site (HTML, CSS, JS), you can run it with any local static server:

```bash
# Option 1: Python
python -m http.server 8080

# Option 2: Node.js (npx)
npx serve .
```

Then open `http://localhost:8080` in your browser.

## Deploy

- **GitHub Pages:** Push the folder to a GitHub repository, go to **Settings → Pages**, and select the `main` branch (`/root`).
- **Netlify:** Drag and drop the project folder into Netlify Drop, or connect the GitHub repository with no build command required.

## Add a Testimonial

The Testimonials section reads `testimonials.js`. While the list in that file is empty, the section and its menu link are hidden. After the first entry is added, both appear and the Contact heading changes from 08 to 09.

1. Open `testimonials.js`.
2. Find `const TESTIMONIALS_DATA = [` and the closing `];`.
3. Inside the brackets, add one entry. Copy the commented example at the top of the file and remove the `//` marks:
   ```js
   {
     quote: { en: "What they said, in English.", ar: "ما قالوه بالعربية." },
     name: "Full Name",
     role: { en: "Role, Company", ar: "المسمى الوظيفي، الشركة" },
     link: "https://www.linkedin.com/in/their-profile",
     photo: "assets/testimonials/their-name.jpg"
   }
   ```
4. Put a comma between entries. `link` and `photo` are optional. `quote` and `name` are required. If an `ar` value is missing, the English text shows in Arabic mode.
5. If you use a photo, add the image file to `assets/testimonials/` (a square image works best).
6. Only add a quote the person agreed to share.
7. Commit and push to `main` for GitHub Pages, and redeploy the same files to Netlify.

## Edit the Skill and Tool Popups

Each chip in the Skills section opens a short popup. The text lives in the `SKILL_INFO` object in `script.js`, keyed by the chip's `data-skill` value in `index.html`. Each entry has an `en` and an `ar` string.

## On-page Search

The search icon in the navbar searches the visible text of the page (all sections, in the current language). It runs in the browser only. It does not search the CV PDF, the project images or the workbook files.

## Assets to Add

Place these two files in `assets/` before publishing:
1. `assets/pizza-dashboard.jpg` — Screenshot of the Pizza Delivery Performance Dashboard.
2. `assets/Mohammed_Ragab_CV_Data_Analyst.pdf` — Resume PDF.

## Cache busting on every deploy

`index.html` loads `styles.css`, `projects.js`, `testimonials.js` and `script.js` with a `?v=` version (for example `?v=20261204a`). Change that value in all four places whenever any of those files changes, so phones and browsers fetch the new copy instead of an old cached one.

## Pricing plan (inside Services)

The pricing block is visible at the bottom of the Services section in `index.html` (`<div class="pricing" id="pricing">`). It has no prices or delivery times on purpose. Two tracks (For individuals, For companies), each with three scope tiers (Starter, Standard, Advanced) that list what is included and who each tier is best for, plus an "Also available" row (Logo Design, Website Design) and a "get in touch" line.

To add prices later: put a line like `<p class="pricing-price">From $X</p>` under each tier's `<h5 class="card-title">` and, if you want, a `<p class="pricing-delivery"><strong>Delivery:</strong> N days</p>` after the "Best for" line, then bump the `?v=` version in `index.html`. The classes `.pricing-price` and `.pricing-delivery` need a small CSS rule back in `styles.css` (a margin for the price, a top border for the delivery line). To hide the whole block again, add the word `hidden` to the `<div class="pricing" ...>` tag.
