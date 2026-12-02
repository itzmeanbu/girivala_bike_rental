# GIRIVALA BIKE RENTAL

Website for **GIRIVALA BIKE RENTAL**, Tiruvannamalai, Tamil Nadu. Bike and scooter rental, taxi service and travel assistance, with WhatsApp booking.

Plain HTML, CSS and JavaScript. No build step, no dependencies.

## Project structure

```
.
├── index.html        # page markup
├── css/style.css     # all styles
├── js/main.js        # WhatsApp links, booking form, mobile menu
├── images/           # photos used on the page
├── .nojekyll         # tells GitHub Pages to serve files as they are
└── README.md
```

## Before going live: fill in the placeholders

1. **WhatsApp number**: open `js/main.js` and change `var PHONE="91XXXXXXXXXX";` to the real number with country code and no `+` or spaces (for example `919876543210`). Every "Book" button and the booking form use this one value.
2. **Prices and bike models**: in `index.html`, search for `₹ ____` and `Model name to be added`.
3. **Address and phone**: in `index.html`, search for `[Full address here]`, `[Phone number]` and `[WhatsApp number]`.
4. **About text**: replace `[Add a short line about the owner...]` in the About section.
5. **Social links**: the Facebook and Instagram links in the footer currently point to `#`.
6. **Google Maps button**: it searches for "Tiruvannamalai". Replace the `href` with the shop's exact Google Maps link.
7. **Footer note**: remove "Demo design with placeholder details." once everything is filled in.

## Run locally

Open `index.html` in a browser, or run a local server:

```
python3 -m http.server 8000
```

then visit http://localhost:8000.

## Deploy

### GitHub Pages (free)
1. Create a new repository on GitHub and upload all files, keeping `index.html` in the root.
2. Go to **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
4. After a minute the site is live at `https://<username>.github.io/<repo-name>/`.

### Netlify or Cloudflare Pages
Connect the repository (or drag the folder in), leave the build command empty and set the publish directory to `/`.

### Custom domain
Add the domain under the host's settings, then create the DNS records the host asks for.

## Notes

- Fonts (Bricolage Grotesque and Source Sans 3) load from Google Fonts, so the page needs internet access to show them.
- Photos in `images/` are small, so the hero image may look soft on large screens. Replace them with higher-resolution photos of the shop's own bikes, keeping the same file names.
