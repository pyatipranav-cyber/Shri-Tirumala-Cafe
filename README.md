# Shree Tirumala Café — Website

A static website with no build step and no database: plain HTML, CSS and JS. It's built mobile-first and deploys to Vercel straight from GitHub.

| File | What it is | Who edits it |
|---|---|---|
| `index.html` | Page structure, SEO tags and Restaurant schema | Developer |
| `styles.css` | Design: colours, fonts, animations | Developer |
| `script.js` | Menu filters, WhatsApp form, open/closed badge, parallax | Developer |
| `menu.js` | **Menu: dishes, prices, photos, tags** | **Café staff** |
| `config.js` | **Phone, WhatsApp, address, hours, links, offers, reviews** | **Café staff** |
| `vercel.json` | Vercel settings (clean URLs, security headers) | No need to edit |
| `robots.txt`, `sitemap.xml` | Search-engine files | Change domain once |
| `og-image.jpg` | Preview image for WhatsApp/Facebook shares (1200×630) | Optional |
| `favicon.svg`, `404.html` | Tab icon, not-found page | No need to edit |

All files sit in one flat folder. Photos go in the **same folder**, next to `index.html`.

---

## 1. Deploy: GitHub → Vercel → custom domain

**A. Upload to GitHub**
1. Go to github.com and click **New repository**. Name it `shree-tirumala-cafe` and choose **Private** or Public. Click **Create**.
2. On the new repo page, click **uploading an existing file**.
3. Unzip the ZIP. Select **all the files inside** (not a folder) and drag them in.
4. Click **Commit changes**.

**B. Import into Vercel**
1. Go to vercel.com, then **Add New… → Project**.
2. Find `shree-tirumala-cafe` and click **Import**.
3. Framework Preset: **Other**. Leave Build Command and Output Directory **empty**. Root Directory: `./`.
4. Click **Deploy**. In about 30 seconds you get a live link like `shree-tirumala-cafe.vercel.app`.

**C. Add the custom domain**
1. In the Vercel project, open **Settings → Domains** and add `shreetirumalacafe.in` (or whatever domain was bought). Add the `www.` version too.
2. Vercel shows the DNS records to add. At the domain registrar (GoDaddy, Hostinger and so on), add:
   - `A` record: `@` → `76.76.21.21`
   - `CNAME` record: `www` → `cname.vercel-dns.com`
   *(If the Vercel screen shows different values, use those.)*
3. Wait for both to show **Valid Configuration**. HTTPS is set up automatically.
4. If the domain is not `www.shreetirumalacafe.in`, search and replace that text in `index.html`, `robots.txt`, `sitemap.xml` and `config.js` (`siteUrl`).

From then on, every file you edit on GitHub (click the file, then ✏️, then Commit) goes live within a minute.

---

## 2. Everyday edits (no coding)

### Change a price or dish → `menu.js`
```js
{ id: "benne-masala", cat: "dosa", name: "Benne Masala Dosa", desc: "...", price: 90, veg: true, tags: ["bestseller"], img: "dish-benne-masala-dosa.jpg", available: true },
```
- `price: 90` shows **₹90**. `price: null` shows **"Ask at counter"**.
- `available: false` greys the dish out and adds a "Sold out today" tag.
- `tags`: `"bestseller"`, `"spicy"`, `"new"`, `"jain"`
- To add a dish, copy a line and give it a new unique `id`.
- To add a category, add it to `MENU_CATEGORIES` and use its `id` in `cat`.
- To change the 4 big "Signature plates" cards, edit `SIGNATURE_IDS` at the bottom.
- Keep every comma and quote mark. If the menu disappears after an edit, a comma is missing.

### Phone, WhatsApp, hours, links → `config.js`
- `phone` / `whatsapp`: digits only, with country code, e.g. `"919876543210"`.
- `hours`: `mon: ["07:00", "22:00"]` in 24-hour time. `wed: null` marks a weekly off day. The "Open now / Closed" badge uses Indian time automatically.
- `links`: paste the Instagram, Google Business Profile, Zomato and Swiggy URLs. An empty `""` hides that button.
- `offers`: edit, add or remove offers. An empty list `[]` hides the section.
- `reviews`: **real reviews only**, copied with the customer's name as written. Never invent reviews.
- `formspreeId`: optional. Create a free form at formspree.io and paste its ID to also receive each enquiry by e-mail.

### Photos → drop in files with these exact names
Upload them to the GitHub repo next to `index.html`. A missing photo shows a styled placeholder, so nothing breaks.

**Export JPG at 80% quality, under 250 KB each** (use squoosh.app). Shoot in daylight, close-up, on a banana leaf or a steel plate.

| File name | Size (px) | What to shoot |
|---|---|---|
| `hero.jpg` | 2000×1300 landscape | Hero shot: benne dosa + podi idli + filter coffee on a leaf, dark background |
| `about-kitchen.jpg` | 1000×1200 portrait | Ghee going onto dosas on the tawa |
| `about-coffee.jpg` | 800×800 | Filter coffee being poured between tumbler and dabara |
| `gallery-1.jpg` | 900×1200 portrait | Café front with signboard (daytime) |
| `gallery-2.jpg` … `gallery-6.jpg` | 1000×800 | Thatte idli, dosa on the tawa, seating area with guests (get consent), coffee, chutneys |
| `dish-ghee-podi-idli.jpg` | 800×1000 portrait | Signature card |
| `dish-benne-masala-dosa.jpg` | 800×1000 portrait | Signature card |
| `dish-bisi-bele-bath.jpg` | 800×1000 portrait | Signature card |
| `dish-filter-coffee.jpg` | 800×1000 portrait | Signature card |
| All other `dish-*.jpg` (named in `menu.js`) | 400×400 square | Top-down plate photo |

Total: **9 section photos + 24 dish photos.** Change `img:` in `menu.js` if you use different names.

---

## 3. SEO checklist (already built in)
- Title, description, canonical, Open Graph and Twitter tags in `index.html`
- `Restaurant` JSON-LD schema with address, hours, cuisine and menu. **When phone or hours change, update the `<script type="application/ld+json">` block in `index.html` too.** Add `"telephone": "+91XXXXXXXXXX"` once confirmed.
- `robots.txt` and `sitemap.xml`. Submit the sitemap in Google Search Console after launch.
- Test the schema at search.google.com/test/rich-results

---

## 4. Launch checklist
- [ ] All VERIFY WITH OWNER items below are confirmed
- [ ] Real phone + WhatsApp in `config.js`; tap Call / WhatsApp / Directions on a real phone
- [ ] Prices filled in `menu.js` (no "Ask at counter" left unless intended)
- [ ] At least the hero photo, 4 signature photos and the café front photo uploaded
- [ ] Enquiry form tested end-to-end: WhatsApp opens with the message pre-filled
- [ ] Map pin lands at the right building (otherwise change `mapQuery` to the exact Google Maps name)
- [ ] Domain connected, HTTPS padlock showing, `www` and non-`www` both work
- [ ] JSON-LD updated (phone, hours) and passes the Rich Results Test
- [ ] Google Business Profile: website link set to the new domain
- [ ] Google Search Console: property added, sitemap submitted
- [ ] Lighthouse (Chrome DevTools) mobile score checked: aim for 90+ Performance, 95+ Accessibility/SEO
- [ ] QR code printed for tables, pointing to `https://yourdomain/#menu`

## 5. VERIFY WITH OWNER
1. **Phone and WhatsApp numbers**: not found online.
2. **Opening hours and weekly off day**: placeholder 7 AM–10 PM daily.
3. **Full menu and every price**: dish list is a starter set; all prices left blank.
4. **Pure vegetarian?** The site currently says vegetarian.
5. **Exact address, PIN (590006 assumed) and landmark**: address taken from the Zomato listing (Bebalgi Plaza, Angol Main Road).
6. **Kannada spelling** of the name: ಶ್ರೀ ತಿರುಮಲ ಕೆಫೆ
7. **Story copy**: "batter ground fresh daily", "pure ghee", "Bengaluru darshini style". Confirm, or replace with the owner's real story.
8. **Offers**: bulk/party orders and office breakfast runs. Confirm the café offers these.
9. **Zomato rating 4.0**: confirm the current figure and paste the Zomato URL.
10. **Instagram / Facebook / Google Business Profile / Swiggy links**
11. **Is this the "Rameshwaram-style Tirumala Café, Tilakwadi"** that Belgaum Foodies announced? Useful launch story if yes.
12. **Domain name** to buy (placeholder `shreetirumalacafe.in`)
13. **Seating/dine-in, parking, UPI/card payment, delivery apps**: add to the page once confirmed.
