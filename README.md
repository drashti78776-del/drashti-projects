# Premium Personal Portfolio Website

An interactive, premium, and fully responsive Personal Portfolio Website designed for web developers, software engineering interns, or full-stack developers. Built from scratch using **HTML5, CSS3, and Vanilla JavaScript**, it features modern design systems like glassmorphism, mouse-glow cards, interactive backgrounds, and fluid scroll animations.

---

## 🚀 Features

- **Double-Layered Interactive Background**: A custom HTML5 Canvas particle network that moves and reacts dynamically, floating behind glassmorphic panels.
- **Custom Glow Cursor**: A premium smooth-moving dual-cursor that snaps and grows over interactive elements.
- **Fluid Light/Dark Themes**: Integrated dark/light color systems that persist in local storage.
- **Dynamic Typing Animation**: Real-time role cycling with deleting and typing micro-states.
- **Intersection Scroll Reveals**: Seamless page transitions and fade-ins triggered as elements enter the viewport.
- **Interactive Project Filtering**: Responsive filter categories (All, Frontend, Full Stack, JS) that render grid cards with soft zoom-in/out motions.
- **Dynamic Timelines**: Chronological responsive timelines for education and the Navodita Infotech Web Development Internship.
- **Lightbox Certificate Viewer**: Seamless image loading modal with scale, rotate, and pan controls.
- **Interactive GitHub Contribution Grid**: Custom calendar mockup displaying mock commit data, with clickable cells showing daily coding contributions.
- **Printable Resume Engine (`resume.html`)**: Beautiful, print-styled resume document allowing users to print or save directly to PDF (`Ctrl + P`).
- **Custom Interactive 404 Page**: Responsive fallback page with navigation actions.

---

## 📁 Project Directory Structure

```text
Portfolio/
│
├── index.html            # Main site entrypoint
├── 404.html              # Custom 404 page
├── resume.html           # Print-friendly resume
├── css/
│   └── style.css         # CSS style variables, glassmorphic layout, layout styles, and print queries
├── js/
│   └── script.js         # Interactive engines (canvas particles, cursor, filters, validation, lightbox)
├── images/               # Media storage (avatars, certificate and project representations)
├── assets/               # Resume downloads, document assets
└── README.md             # Project instruction manual
```

---

## 🛠️ Technology Stack

- **Markup**: HTML5 (Semantic and SEO optimized)
- **Styling**: Vanilla CSS3 (Custom design system, flexbox/grid, custom attributes)
- **Scripting**: Vanilla JavaScript ES6+
- **Typography**: Poppins & Outfit (Google Fonts)
- **Icons**: Font Awesome v6 Free (via CDN)

---

## 💻 Getting Started

### Running Locally
To launch the website, simply open `index.html` in any web browser of your choice.

Alternatively, you can run a local server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js (http-server)
npx http-server -p 8000
```
Then, access `http://localhost:8000` in your browser.

### Exporting the Resume to PDF
1. Open `resume.html` in your web browser.
2. Press `Ctrl + P` (or `Cmd + P` on macOS) to open the browser print dialog.
3. Set the print destination to **Save as PDF**.
4. Check "Background graphics" to preserve background gradients, and set margins to **None** or **Default**.
5. Click **Save**.
