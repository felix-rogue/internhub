# InternHub

Welcome to **InternHub**, our Semester 1 Web Development Assignment (WDA) group project! We built this web application to help students discover internships, track their applications, and improve their career readiness—all in one place.

---

## About the Project

As 1st-year B.Tech students, finding internships and keeping track of where we've applied can get messy. Our team created **InternHub** to solve this with a clean, beginner-friendly interface where users can:
- Create an account and set up their student/career profile through a 4-step onboarding flow.
- Browse and filter internships by category or keyword.
- Save internships to check out later.
- Track application statuses from *Applied* to *Selected*.
- Earn XP and level up by completing career readiness tasks.

Everything runs directly in the browser using `localStorage`, so no backend or database setup is needed.

---

## Features

- **Login & Sign Up:** Simple authentication flow with form validation saved in `localStorage`.
- **4-Step Onboarding:** Collects user status (College Student, School Student, etc.), basic details, education background, and career interests.
- **Dashboard:** Displays a personalized welcome banner, animated stats (applications, saved internships, XP, level), and recommended opportunities matched to your profile.
- **Explore Internships:** Search bar, category filter (*Web Development*, *Data Science*, *AI / ML*, *Finance*, *Marketing*), and work mode filter (*Remote*, *Hybrid*, *On-site*).
- **Internship Details Popup:** Click **View Details** on any card to open a modal with the role description, required skills, and quick Save/Apply actions.
- **Saved Internships:** Bookmark internships for later.
- **Application Tracker:** Update the status of each application (*Applied*, *Under Review*, *Interview*, *Selected*, *Rejected*) or remove entries.
- **Career Readiness:** Interactive checklist with an animated progress bar that awards XP as tasks are completed.
- **Profile Page:** View and edit personal, educational, and career details anytime.
- **Dark / Light Mode Toggle:** Switch themes anytime from the navbar (saved in `localStorage`).
- **Responsive Design:** Works on both desktop and mobile screens with a collapsible navigation menu.

---

## Recent Updates & What We Learned

As 1st-year B.Tech students learning web development, we kept improving the site as we learned new HTML, CSS, and JavaScript concepts:

- **CSS Animations & UI Polish:** Added `@keyframes` animations (waving hand emoji, hero banner shine sweep, floating login logo, staggered card fade-ins, and smooth hover lifts), colored company initial badges on cards, a subtle radial/dot backdrop on the login & onboarding screens, and larger logo sizing so our logo is clearly visible.
- **Dark / Light Theme:** Learned how to toggle CSS classes (`body.dark`) with JavaScript and save theme preferences in `localStorage`.
- **Interactive Modal & Filters:** Built a blurred popup modal (`#detailsModal`) that closes with `✕`, clicking outside, or pressing `Esc`, plus a Work Mode filter (`Remote`, `Hybrid`, `On-site`).
- **JavaScript & Bug Fixes:**
  - Added smooth number count-up animations (`requestAnimationFrame`) and a floating `+XP!` toast when earning XP.
  - Made Dashboard recommendations adapt to the user's onboarding skills, interests, and preferred work mode.
  - Added `Applied ✓` button states across all pages and active tab highlighting in the navbar.
  - Fixed new signups so they start with fresh stats (`0` XP/applications) instead of keeping previous user data, and added HTML escaping (`escapeHtml`) for safer profile rendering.

---

## Tech Stack

- **HTML5** — Page structure and layout (`index.html`)
- **CSS3** — Styling, flexbox/grid layouts, and responsive media queries (`style.css`)
- **JavaScript (Vanilla JS)** — DOM manipulation, filtering, XP/level logic, and `localStorage` persistence (`script.js`)

---

## Project Structure

```text
WDA SEMESTER (1)/
├── index.html       # Main HTML structure (Auth, Onboarding, Dashboard & Pages)
├── style.css        # Styling and responsive design
├── script.js        # App logic, data, and localStorage handling
├── WDA logo.jpg     # InternHub logo
└── README.md        # Project documentation
```

---

## How to Run Locally

1. Clone this repository:
   ```bash
   git clone https://github.com/felix-rogue/internhub.git
   ```
2. Open the project folder.
3. Double-click `index.html` (or open it with Live Server in VS Code) to launch it in your browser.

---

## Team Members

Built collaboratively by our B.Tech 1st Year WDA Group:

- **Adrito Saha (Team Representative)** — HTML
- **Pratyush Mondal** — CSS
- **Srinjeet Mallick** — CSS
- **Harshita Singh** — JavaScript
- **Trisha Chaudhary** — HTML
- **Apurva Ojha** — HTML
- **Shourya Goswami** — JavaScript
- **Aryant Kumar** — CSS
- **Shashank Kumar** — JavaScript
- **Anantika Rathore** — HTML

---

## Future Improvements

- Connect to a real backend/database (like Node.js + MongoDB or Firebase) for user accounts.
- Fetch live internship listings via an API.
- Add resume upload and PDF preview support.
