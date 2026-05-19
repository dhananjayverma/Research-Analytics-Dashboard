# Chandigarh University Research Analytics Dashboard (CU-IMS Integration)

A high-fidelity, premium academic analytics platform and modular navigation utility built exclusively for **Chandigarh University**. This interface provides researchers, faculty, and administrators with key metrics on publications, patents, and grants, featuring an authentic, pixel-perfect replication of the **CU-IMS** header.

---

## 🚀 Key Features

### 1. Authentic CU-IMS Top Navigation Bar
* **Official Branding**: Direct integration of the authentic Chandigarh University IMS logo (`logo.png`).
* **Centered Search Pill**: A wide, sleek, off-white search input featuring the official placeholder `"Search & Bookmark your page"`, custom hover states, and an interactive red-glow focus outline with icon state transitions.
* **Unified Bounding Alignment**: All toggle triggers, utility controls, and profile avatars are mathematically locked to identical `36px` x `36px` bounding circles to achieve perfect vertical center alignment.
* **Full-Width Symmetrical Spread**: The header container matches the lateral padding (`30px`) of the dashboard below and spreads dynamically to align pixel-for-pixel with your main website contents.

### 2. High-Performance Research Analytics Dashboard
* **Modern Highcharts Pillar Graph**: Column bars with linear red gradients (`#ff4d4d` → `#DD1717`), rounded column borders, and clean category label overrides that eliminate ugly default blue underlines.
* **Enterprise SaaS Tables**: Complete grid-aligned tables using custom monospace developer IDs, pastel status pills, sticky pinned headers, and wrapping research titles.
* **Smooth Tactile Scrolling**: Table containers have a fixed height with smooth scrolling and transparent custom red scroll tracks that glow on hover.

---

## 🛠️ Technology Stack

This project is built using a pure, ultra-fast vanilla stack. It does not require any compilers, bundlers, or third-party servers to run:
* **HTML5**: Responsive semantic structural layers.
* **CSS3**: Styled with CSS Variables, layout flexbox grids, and fluid transition keyframes.
* **ES6 Javascript**: Standard reactive UI animations and Highcharts canvas bindings.
* **Icon Set**: FontAwesome `6.4.0` (loaded via CDN).
* **Data Visualizations**: Highcharts `v10.3.3` (loaded via CDN).

---

## 📂 File Directory Structure

```bash
ui/
├── index.html          # Core dashboard structure and data markup
├── index.css           # Primary application stylesheet and layout rules
├── index.js            # Highcharts canvas configs and chart interactions
├── navbar.html         # Standalone modular CU-IMS header component (Mockup)
├── navbar.css          # Stylesheet for the modular header component
├── logo.png            # Official Chandigarh University IMS brand asset
├── anjan_avatar.png    # Local faculty photo (Dr. Anjan Layek)
└── README.md           # Project documentation and specifications
```

---

## ⚙️ Quick Start Guide

### 1. Run Locally
To run and test the application, simply open the main file inside any web browser:
* Double-click **[`index.html`](index.html)** to launch the live Research Analytics Dashboard.
* Double-click **[`navbar.html`](navbar.html)** to view the standalone, modular navigation bar demo.

### 2. Standalone Code Integration
If you wish to copy and integrate the **CU-IMS navbar** into other existing university portal pages:
* Copy the HTML structure between `<!-- Authentic CU-IMS Navigation Bar -->` in `navbar.html`.
* Link the companion `navbar.css` stylesheet in the head block of your target page.

---

## 🎨 Premium Visual Elements Implemented

```css
/* Color Palette Reference */
--primary: #DD1717;      /* Official CU Crimson Brand Red */
--text-main: #333333;    /* Professional slate charcoal */
--text-muted: #64748b;   /* Sleek support slate grey */
--border-color: #cbd5e1; /* Symmetrical divider outlines */
```

* **Focus Glow Animation**:
  Focusing on the search bar applies an elegant bounding glow using `box-shadow: 0 0 0 4px rgba(221, 23, 23, 0.08);`.
* **Animated Notification Bell Pulse**:
  The notification badge constantly pulses at standard intervals to attract user attention using custom `@keyframes bellPulse` rules.
