# Invoice-Generator
# 🧾 Indian Tax Invoice Generator

A simple, clean, and professional **Indian Tax Invoice Generator** built with **HTML, CSS, and vanilla JavaScript**.

This project was created by **Anika** as a practice project to learn and demonstrate frontend web development concepts such as DOM manipulation, dynamic table rows, calculations, event handling, responsive styling, and browser-based printing.

🔗 **Live Demo:** [Invoice Generator](https://anikaag100.github.io/Invoice-Generator/)

🔗 **GitHub Repository:** [anikaag100/Invoice-Generator](https://github.com/anikaag100/Invoice-Generator)

---

## ✨ Features

* 📄 Professional tax invoice layout
* 🇮🇳 Indian date format (`DD/MM/YYYY`)
* 🔢 Editable invoice number
* 👤 Client/company billing details
* 🧾 Add multiple invoice items dynamically
* ➕ Add new items with one click
* ❌ Remove individual invoice items
* 🧮 Automatic quantity × rate calculation
* 💰 Automatic subtotal calculation
* 🧾 Automatic **18% GST** calculation
* 💵 Automatic grand total calculation
* 🖨️ Print invoice directly from the browser
* 📥 Save invoice as PDF using the browser's print dialog
* 🧹 Print-friendly layout that hides unnecessary controls
* 🎨 Clean and professional invoice styling
* 🚫 No frameworks or external JavaScript libraries required

---

## 🖥️ Preview

The generated invoice includes:

**TAX INVOICE**

**Invoice No:** `INV-2026-001`
**Date:** Automatically generated in Indian format

### Business Details

**Zenith Innovations Pvt. Ltd.**

Unit 402, Cyber Hub, Sector 62
Noida, Uttar Pradesh 201309
Email: [billing@zenithinnovations.in](mailto:billing@zenithinnovations.in)
GSTIN: 09AAACA1234A1Z5

### Billed To

* Client / Company Name
* Client Address
* Client GSTIN (Optional)

### Invoice Items

| Description              | Qty | Rate (₹) | Amount (₹) |
| ------------------------ | --: | -------: | ---------: |
| Web Development Services |   1 |     0.00 |       0.00 |

Users can add or remove rows as required.

### Invoice Summary

* **Subtotal:** ₹0.00
* **GST (18%):** ₹0.00
* **Grand Total:** ₹0.00

---

## 🛠️ Technologies Used

### HTML5

Used to create the structure of the invoice, including:

* Invoice header
* Business information
* Client information
* Invoice items table
* Terms & conditions
* Totals section
* Action buttons

### CSS3

Used for:

* Invoice layout
* Typography
* Spacing
* Borders and shadows
* Buttons
* Table styling
* Print-specific styling

The project also uses a CSS `@media print` rule to create a cleaner version of the invoice when printing or saving it as PDF.

### JavaScript

Vanilla JavaScript powers the interactive functionality:

* Automatic date generation
* Dynamic invoice rows
* Quantity/rate calculations
* GST calculation
* Subtotal and grand total updates
* Removing invoice rows
* Browser print functionality

The JavaScript initializes the invoice with one item row when the page loads.

---

## 📁 Project Structure

```text
Invoice-Generator/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

### `index.html`

Contains the complete invoice structure and links the CSS and JavaScript files.

### `style.css`

Contains all visual styling and print-specific rules.

### `script.js`

Contains the invoice's interactive functionality and calculations.

### `README.md`

Project documentation and usage instructions.

---

## 🚀 Getting Started

No build tools, package managers, or dependencies are required.

### 1. Clone the repository

```bash
git clone https://github.com/anikaag100/Invoice-Generator.git
```

### 2. Open the project

```bash
cd Invoice-Generator
```

### 3. Run the project

Simply open:

```text
index.html
```

in any modern web browser.

You can also use VS Code with the **Live Server** extension for local development.

---

## 📖 How to Use

### Step 1 — Open the Invoice Generator

Open the project in your browser.

The invoice will automatically display the current date in Indian format.

### Step 2 — Enter Invoice Details

Update the invoice number if required.

Example:

```text
INV-2026-001
```

### Step 3 — Enter Client Information

Fill in:

* Client / Company Name
* Client Address
* Client GSTIN (optional)

### Step 4 — Add Invoice Items

Enter the service or product description.

Then enter:

* Quantity
* Rate

The amount is automatically calculated using:

```text
Amount = Quantity × Rate
```

### Step 5 — Add More Items

Click:

```text
+ Add Item
```

to create another invoice row.

### Step 6 — Remove an Item

Click the `X` button beside an item to remove that row.

The totals are recalculated automatically.

### Step 7 — Check the Totals

The application automatically calculates:

```text
Subtotal = Sum of all item amounts

GST = Subtotal × 18%

Grand Total = Subtotal + GST
```

### Step 8 — Print or Save as PDF

Click:

```text
Print / Save as PDF
```

The browser's print dialog will open.

From there, you can either:

* Print the invoice
* Select **Save as PDF**
* Choose the destination
* Save the final invoice

---

## 🧮 GST Calculation

The project currently uses a fixed GST rate of **18%**.

For example, if:

```text
Subtotal = ₹10,000
```

then:

```text
GST = ₹10,000 × 18%
    = ₹1,800
```

Therefore:

```text
Grand Total = ₹10,000 + ₹1,800
            = ₹11,800
```

The calculation is handled automatically by JavaScript.

---

## 🖨️ Print & PDF Support

The project includes a dedicated print stylesheet.

When printing:

* Add Item buttons are hidden
* Remove buttons are hidden
* Print button is hidden
* Input borders are removed
* Invoice shadows are removed
* The invoice expands to use the printable page area

This makes the printed/PDF version look more like a traditional invoice document.

---

## 🎯 Learning Objectives

This project demonstrates several important frontend development concepts.

### DOM Manipulation

JavaScript dynamically creates invoice rows and updates existing elements.

### Event Handling

The project listens for events such as:

* Button clicks
* Number input changes
* Row removal
* Print button clicks

### Dynamic Calculations

Invoice totals are recalculated whenever quantity or rate changes.

### Date Formatting

The browser's current date is displayed using the Indian locale:

```javascript
toLocaleDateString('en-IN')
```

### Responsive & Print Styling

CSS is used to make the invoice visually clean and printer-friendly.

---

## 🔧 Customization

The invoice can easily be customized for different businesses.

### Change Business Name

Edit the business details in `index.html`.

Example:

```html
<p><strong>Your Company Name</strong></p>
```

### Change Address

Update the address fields in the business details section.

### Change GSTIN

Replace the existing GSTIN with the appropriate business GSTIN.

### Change GST Rate

The GST rate is currently defined in `script.js`:

```javascript
const taxRate = 0.18;
```

For example, a 12% rate would be:

```javascript
const taxRate = 0.12;
```

> **Note:** The appropriate GST rate depends on the goods/services and applicable tax rules. This project is a frontend practice/demo tool and should not be treated as tax or legal advice.

### Change Invoice Styling

Colors, spacing, fonts, buttons, tables, and print behavior can be customized in:

```text
style.css
```

---

## ⚠️ Current Limitations

This project is intentionally lightweight and frontend-only.

Currently, it does **not** include:

* Database storage
* User authentication
* Invoice history
* Automatic invoice numbering
* Server-side invoice generation
* Email delivery
* Payment gateway integration
* Downloading invoices directly as a generated PDF file
* Persistent client information
* Tax rate selection
* CGST/SGST/IGST separation
* HSN/SAC management
* Digital signatures

The current PDF workflow relies on the browser's native **Print → Save as PDF** functionality.

---

## 🚀 Future Improvements

Possible improvements for future versions include:

* [ ] Add CGST, SGST and IGST support
* [ ] Add configurable GST rates
* [ ] Add HSN/SAC codes
* [ ] Add automatic invoice numbering
* [ ] Add company logo upload
* [ ] Add invoice history
* [ ] Store invoices using Local Storage
* [ ] Add downloadable PDF generation
* [ ] Add invoice templates
* [ ] Add currency customization
* [ ] Add customer management
* [ ] Add payment status
* [ ] Add due-date calculation
* [ ] Add responsive mobile improvements
* [ ] Add dark/light themes
* [ ] Add backend/database support

---

## 👩‍💻 Author

**Anika**

This project was created as a **frontend practice project** to explore HTML, CSS, and JavaScript while building a practical invoice-generation application.

### Project Links

* **GitHub:** [anikaag100/Invoice-Generator](https://github.com/anikaag100/Invoice-Generator)
* **Live Demo:** [Invoice Generator](https://anikaag100.github.io/Invoice-Generator/)

---

## 📄 License

This project is intended primarily for learning and practice.

If you plan to use it for real business invoicing, review and adapt the invoice format, tax calculations, business information, and applicable compliance requirements before using it commercially.

---

## ⭐ Acknowledgements

Built as a practical frontend exercise using:

* HTML5
* CSS3
* Vanilla JavaScript
* Browser Print API

No frontend framework or external JavaScript dependency is required.

---

## 📌 Quick Summary

**Invoice Generator** is a lightweight browser-based application that allows users to create a professional-looking Indian tax invoice, dynamically add invoice items, automatically calculate subtotal and 18% GST, calculate the grand total, and print or save the invoice as a PDF.

It is a simple project, but demonstrates useful real-world frontend concepts such as **DOM manipulation, event handling, dynamic content generation, calculations, CSS layouts, and print styling**.
