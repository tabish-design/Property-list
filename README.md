# Truva Property Flyer Generator

A premium, double-sided WYSIWYG property flyer and real estate inventory generator built for **TRUVA**.

This single-page application is built completely client-side with HTML, CSS (Vanilla), and React (via CDN), allowing for direct hosting on **GitHub Pages** without requiring any database or backend servers.

---

## ✨ Features

- **Double-Sided Builder**: Manage and edit Page 1 (Front Inventory) and Page 2 (Back Cover/Amenities) vertically.
- **Custom Size PDF Export**: Measures table content height dynamically and downloads a PDF fitted at 100% scale without text shrinkage or page splits.
- **Dynamic Table Splitting**: Split any inventory table at a selected row to separate and organize listings.
- **Local CSV & Excel Parsing**: Upload spreadsheet files to populate inventory tables locally in the browser (uses SheetJS).
- **AI Table Extractor**: Paste screenshots of inventory tables to parse them instantly using Google Gemini API.
- **100% Editable WYSIWYG**: Fully editable notes, headers, footers, and Call-to-Action text blocks.
- **Brand Theming**: Built-in official TRUVA brand assets and custom styled components.

---

## 🚀 Hosting on GitHub Pages (Free)

Since this app is a fully static client-side web application, you can host it directly on **GitHub Pages** for free:

### Method 1: Web Browser Upload (Easiest)
1. Go to [github.com](https://github.com) and create a new repository (e.g. `truva-flyer-creator`).
2. Select **Public**.
3. Once the repository is created, click the link to **"uploading an existing file"** in the setup screen.
4. Drag and drop the following files into the browser:
   - `index.html`
   - `style.css`
   - `app.js`
   - `logo.png`
   - `brokerage.png`
   - `README.md`
5. Click **Commit changes** at the bottom.
6. Go to **Settings** (tab at the top) -> **Pages** (in the left sidebar).
7. Under **Build and deployment**, set **Branch** to `main` (or `master`) and click **Save**.
8. After 1-2 minutes, GitHub will give you a live link (e.g. `https://yourusername.github.io/truva-flyer-creator/`) to access the flyer generator!

### Method 2: Git Command Line
If you have Git installed, run:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```
Then go to **Settings** -> **Pages** and enable GitHub Pages on the `main` branch.
