# Admin guide — Properties

Open the admin at **http://localhost:3000/admin**. Everything for properties is in the left menu under **Properties**.

Language: use the **Locale** switch (top right, English / বাংলা) to type the Bangla text. Empty Bangla fields show the English text on the website.

---

## 1. Create a category (the "chips")

**Properties → Property Categories → Create New**

1. **Base type**: Land, Flat or Hotel.
2. **Title** (e.g. "3 Katha Plot") and a short **Chip label** (e.g. "3K").
3. **Status** (Available / Reserved / Sold): the default for every box made from this chip.
4. **Size (sq ft)**, **Facing**, **Price (৳)**.
5. Land only: **Road (ft)** and **Corner premium** (they hide for Flat and Hotel).
6. Flat and Hotel: **Bedrooms** and **Bathrooms** (used by the Bedrooms filter on the Properties page; optional for Hotel).
7. **Save**.

Tip: enter the price **without** the corner extra. On the website a corner plot shows price + 10%.

## 2. Create a template (Property Type)

**Properties → Property Types → Create New**

1. **Title** (e.g. "Land – Standard") and **Base type**.
2. **Page sections**: a new template already has all 11 sections in the design order. Drag a section to move it. Untick **Show this section** to hide it (the row shows "Hidden").
3. Fill each section's default content (this shows on every property that uses the template).
4. **Save**.

To make a variant: open a template → **⋮** menu (top right) → **Duplicate**, then change what you need.

## 3. Create a property

**Properties → Properties → Create New**

**Details tab**
- Title, featured image, **Property Type** (click a button), location, starting price (typed, e.g. "৳40 Lakh / katha"), plot sizes, plot handover.
- **Project status** (Flats only — the buttons appear after you pick a Flat type): Ready to move / Under construction / Upcoming.
- **Card label**: the small gold text on the Properties page card, e.g. "Riviera · Apartments".
- Write the year in **Plot Handover** (e.g. "June 2027"): the Properties page reads the year from it for the "Handover by" filter.
- Hero badges (optional), and **Second section**: title, text, key facts, amenities.

**Sidebar**: the slug is made from the English title (you can change it). Plot counts fill in by themselves when you save.

Use **Save Draft** while working and **Publish changes** to put it on the website. **Preview** opens the page.

## 4. Use the plot builder (Property Section tab)

1. Click **+ Add tab** (e.g. "Block A"). Set a **Number prefix** if you want numbers like A-01.
2. For each row choose **Columns** (1–6). Use **+ Add row** (max 6) and **Remove row**.
3. Put boxes in: drag a chip from the right into a cell, **or** click a chip's **+** to fill the next empty cell.
4. Land only: drag the **Road** chip into one cell, or click **Make this row a road** for a full road row.
5. Drag a box onto an empty cell to move it, or onto another box to swap.
6. **Edit** on a box: give it its own title, size, facing, road, price, corner or status. Empty fields keep the chip's value. **Reset to category defaults** removes its own values. A blue dot = this box has its own values.
7. **Remove** empties the cell.
8. Below the grid: total, available, reserved, sold and lowest available price.

Numbers run 01, 02, 03 … left to right, row after row, and skip roads and empty cells. Each tab starts again at 01.

If you change the Property Type to another base type (e.g. Land → Flat), you are asked first; the boxes and roads are then cleared (tabs and rows stay).

## 5. Give one property its own section (Page sections (overrides) tab)

By default a property shows the template's sections. To change one section for one property only (e.g. its own Gallery):

1. Open the property → **Page sections (overrides)**.
2. The list at the top shows each section and where its content comes from: **Using template default** or **Using project content**.
3. Click **Add Section** and choose the section (only the template's section types are offered).
4. Fill it in and save. The list now says **Using project content** for that section.

Rules:
- One section of each type per property (so one Gallery per property).
- An empty section is ignored (the template content is used).
- Untick **Show this section** in your own section to hide it on this property only.
- A section the template hides cannot be shown by a property.

## 5b. Master plan hotspots, gallery tags and document PDFs

- **Hotspots**: open a template (or a property's own Master plan) → Master plan section. Under the image you see a preview with the dots. **Drag a dot** to move it — its X % and Y % fill in. Use **Add Hotspot** in the list below for a new one (it starts in the middle, dashed), then drag it. Save.
- **Gallery tags**: Properties → **Gallery tags**. Create a tag (English + Bangla name), rename it, change its **Order**, or delete it. In a Gallery section, pick the tag for each photo. The website shows one filter button per tag used.
- **Document PDFs (View buttons)**: in the Paperwork section, each document has "PDF / file for the View button". Upload the PDF there; the website shows **View** and opens it in the browser. The "Checklist PDF" field shows the gold checklist button.

## 6. Leads from the property page

Visitors can send three forms on a property page:
- **Request a callback** (the card on the right) → form "Property enquiry"
- **Hold a plot** (the gold band) → form "Hold a plot"
- **Download brochure** (Master plan) → form "Brochure request" (then the brochure file opens, if you uploaded one in the template's Master plan section)

Read them in **Form Submissions** (left menu). Each one shows the name, phone, property and the plot the visitor picked. The forms themselves are under **Forms** — you can change the button text and confirmation there, but keep the form titles the same (the website finds the forms by title).

## 7. The Properties list

The list shows the image + title (click to edit), the property type, location, price, plot counts, status and two buttons: **View ↗** opens the website page (also for drafts) and **Edit**. If you still see an old "Featured image" column, click **Columns** and switch it off.

## 7b. The All properties page (/projects)

The cards are your **published** properties: featured image, status (Flats), card label, title, location and "From ৳…" — the lowest price of an **available** plot / flat in the plot grid (if there is none, the typed Starting Price is shown).

Texts of the page: **Website → Properties page** (heading, trust numbers, bottom text and links, help box, SEO title). Use the Locale switch for Bangla.

Links with a filter: `/projects?type=land`, `/projects?type=flat`, `/projects?type=hotel`, `/projects?q=Purbachal` (useful for the bottom links or menus).

## 7c. Pages made of blocks (About, Contact, …)

**Pages → About us** (or Contact, or **Create New**):
1. **Hero tab**: set **Type** to **None** (the Page hero block replaces it).
2. **Content tab** → **Add Block** → pick a block (Page hero, Timeline, Team, Contact form + offices, …). Drag blocks to change the order.
3. Writing tips: in headings a new line is a new line and `*word*` is gold; in texts `**word**` is bold and an empty line starts a new paragraph.
4. **SEO tab**: title + description for Google. **Publish**.

The **Contact form + offices** block uses a form from **Forms** (the seed makes "Contact message"). Messages arrive in **Form Submissions**. For a real map: Google Maps → Share → Embed a map → copy only the link inside `src="…"` into the office's map field.

## 7d. The Home page

**Pages → Home** (slug must stay `home`: that is the website's front page). It is built from blocks like any page:
- **Big hero with search**: background image, heading, text. Under "Search bar" add the **Locations** and **Budgets** shown in the lists (a budget is a highest price in ৳). The Project list fills itself with your published Properties. Under "Now building" pick a property for the small card.
- **Properties slider**: leave "Pick properties" empty to show the newest ones, or pick them in your own order.
- **Master plan teaser** and **Construction tracker** show data from the chosen properties (edit the Master plan / Construction progress sections there).
- **Video banner**: paste a YouTube link to get the play button.
- **Enquiry form (site visit)**: uses the form "Site visit request" from **Forms**. A text field named `date` shows the next 7 days as buttons; a required tick box must be ticked. The "Link name" (`visit`) lets buttons jump to the form with `#visit`.
- **Latest news** shows your newest Posts (hidden while there are none).

## 7e. Brand (GCL Property)

The logo is drawn in code (`src/components/GoldeneyeLogo`). When the real logo file arrives, it can be swapped there. The share image for Facebook / WhatsApp is `public/gcl-og.png` — replace it with a real photo or banner (1200 × 630 px).
After a change to Header or Footer texts, click **Save** in **Website → Header / Footer** so the website refreshes them.

## 7f. More pages (Phase 11)

Pages → Book a site visit, EMI calculator, Buyer's guide, After-sales service, Homeowner stories, Privacy policy, Terms & conditions. Each is made of blocks — edit, reorder, add or delete them like the Home page.
- **Text** block (Privacy / Terms): use the toolbar for headings (H2, H3), lists and links.
- After-sales requests arrive in **Form Submissions** under the form **Service request**.

## 8. Demo content

`npm run seed` adds demo data (plus 9 generated demo properties — choose another number with `npm run seed -- --properties=25`): Land / Flat / Hotel templates (all sections filled), 7 categories, three properties — "Goldeneye Green Valley" (Land, with its own Gallery), "Goldeneye Riviera" (Flat) and "Goldeneye Bay Suites" (Hotel) — plus 6 images whose alt text starts with "Demo ·". It also creates the three forms above (not demo; keep them).

It also makes the demo pages **Home**, **/about** and **/contact** and the forms "Contact message" and "Site visit request" (not demo).

Quickest way to remove it: `npm run seed:remove` (properties, templates, categories, tags) or `npm run seed:remove -- --all` (also demo pages and images); add `-- --dry-run` first to see the list.

By hand: in each list (Properties, Property Types, Property Categories, Pages) click **Filters → Demo content → is true**, select all, **Delete**. Delete the properties first, then the templates and categories. In **Media**, delete the images whose alt text starts with "Demo ·".
