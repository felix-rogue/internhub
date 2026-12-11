# InternHub

**InternHub** is our Semester 1 Web Development Assignment (WDA) team project built to help college students discover internships, track applications, build career readiness, and earn XP as they progress.

---

## Project Structure

```text
internhub/
├── HTML/
│   └── index.html    # Main application layout (Login, Dashboard, Explore, Upcoming, Saved, Tracker, Readiness, Profile)
├── CSS/
│   ├── part1-core-auth.css            # Pratyush Mondal — Core tokens, background glow, navbar, layout, buttons & auth
│   ├── part2-dashboard-cards.css      # Srinjeet Mallick — Hero, stats, XP coins, cards, search, upcoming & tracker
│   └── part3-profile-responsive.css   # Aryant Kumar — Career readiness, social profile, footer & responsive queries
├── JS/
│   └── script.js     # App logic, localStorage state, XP system, and interactive views
└── README.md         # Project documentation
```

---

## Features

- **Login & Sign Up:** Simple authentication flow stored in `localStorage`.
- **Dashboard:** Shows applications count, saved count, animated XP card, profile completion percentage, and featured opportunities.
- **Explore & Search:** Filter internship opportunities by keyword and category (*Technology*, *Design*, *Business*, *Marketing*).
- **Upcoming Opportunities:** View upcoming internship drives and bookmark roles.
- **Saved & Application Tracker:** Save opportunities, apply, and update application statuses (*Applied*, *Interview*, *Selected*, *Rejected*).
- **Career Readiness & Profile:** Dynamic readiness ring (`scoreCircle`), growth checklist, editable student profile, and achievement badges.

---

## Tech Stack

- **HTML5** (`HTML/index.html`)
- **CSS3** (`CSS/part1-core-auth.css`, `CSS/part2-dashboard-cards.css`, `CSS/part3-profile-responsive.css`)
- **JavaScript (Vanilla JS)** (`JS/script.js`)
- **Browser Storage:** `localStorage`

---

## How to Run Locally

1. Clone this repository:
   ```bash
   git clone https://github.com/felix-rogue/internhub.git
   ```
2. Open `HTML/index.html` directly in your browser (or launch with VS Code Live Server).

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
