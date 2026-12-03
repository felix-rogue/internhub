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
- **Dashboard:** Displays a welcome message, total applications, saved internships count, XP earned, current level, and recommended opportunities.
- **Explore Internships:** Search bar and category filter (*Web Development*, *Data Science*, *AI / ML*, *Finance*, *Marketing*).
- **Saved Internships:** Bookmark internships for later.
- **Application Tracker:** Update the status of each application (*Applied*, *Under Review*, *Interview*, *Selected*, *Rejected*) or remove entries.
- **Career Readiness:** Interactive checklist with a live progress bar that awards XP as tasks are completed.
- **Profile Page:** View and edit personal, educational, and career details anytime.
- **Responsive Design:** Works on both desktop and mobile screens with a collapsible navigation menu.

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
