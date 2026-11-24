# City One UK: static HTML/CSS/JS site
Run `python3 build.py` to regenerate every page (clean URLs: `/packages/dubai-luxury-escape/` = folder + index.html). Edit data at the top of `build.py`, styles in `assets/css/style.css`.
- Fonts: Plus Jakarta Sans (body/UI) and Playfair Display (headings) via Google Fonts.
- Enquiries: set `endpoint` in `assets/js/config.js` (JSON POST, e.g. Formspree). Until then the form shows a clear "not switched on" message.
- Images: Unsplash (hotlinked) for Dubai, Abu Dhabi, Bali and Maldives plus your desert safari photo in the hero carousel. See assets/IMAGE-CREDITS.md. Add your own at assets/img/photos/<key>.jpg to override or fill gaps.
- Replace `DOM` and `INFO` in build.py with the real domain and verified company details, then rebuild.
- Host on any static host (Vercel/Netlify/cPanel). Legal pages are drafts needing UK professional review. No ATOL/ABTA claims made.
