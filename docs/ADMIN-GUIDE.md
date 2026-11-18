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
6. **Save**.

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

## 6. Demo content

`npm run seed` adds demo data: Land / Flat / Hotel templates, 5 categories, "Goldeneye Green Valley" (with its own Gallery) and "Goldeneye Riviera" (uses the template Gallery), plus 4 images whose alt text starts with "Demo ·".

To remove it: in each list (Properties, Property Types, Property Categories) click **Filters → Demo content → is true**, select all, **Delete**. Delete the properties first, then the templates and categories. In **Media**, delete the images whose alt text starts with "Demo ·".
