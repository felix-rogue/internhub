// =====================================
// INTERNHUB - MAIN JAVASCRIPT
// =====================================

// SAMPLE INTERNSHIP DATA

let internships = [
    {
        id: 1,
        role: "Frontend Developer Intern",
        company: "TechNova",
        category: "Technology",
        stipend: "₹12,000/month",
        duration: "3 months",
        icon: "T"
    },
    {
        id: 2,
        role: "UI/UX Design Intern",
        company: "PixelCraft",
        category: "Design",
        stipend: "₹10,000/month",
        duration: "2 months",
        icon: "P"
    },
    {
        id: 3,
        role: "Data Analyst Intern",
        company: "DataSphere",
        category: "Technology",
        stipend: "₹15,000/month",
        duration: "3 months",
        icon: "D"
    },
    {
        id: 4,
        role: "Marketing Intern",
        company: "BrandUp",
        category: "Marketing",
        stipend: "₹8,000/month",
        duration: "2 months",
        icon: "B"
    },
    {
        id: 5,
        role: "Business Analyst Intern",
        company: "GrowthX",
        category: "Business",
        stipend: "₹12,000/month",
        duration: "3 months",
        icon: "G"
    },
    {
        id: 6,
        role: "Python Developer Intern",
        company: "CodeBase",
        category: "Technology",
        stipend: "₹14,000/month",
        duration: "3 months",
        icon: "C"
    }
];


// UPCOMING OPPORTUNITIES - DEMO DATA

let upcoming = [
    {
        id: 101,
        role: "Software Engineering Intern",
        company: "FutureTech",
        category: "Technology",
        date: "15 January 2027",
        stipend: "₹15,000/month"
    },
    {
        id: 102,
        role: "Product Design Intern",
        company: "CreativeLabs",
        category: "Design",
        date: "22 January 2027",
        stipend: "₹12,000/month"
    },
    {
        id: 103,
        role: "Business Development Intern",
        company: "NextGen",
        category: "Business",
        date: "1 February 2027",
        stipend: "₹10,000/month"
    },
    {
        id: 104,
        role: "Digital Marketing Intern",
        company: "MarketPro",
        category: "Marketing",
        date: "10 February 2027",
        stipend: "₹9,000/month"
    }
];


// LOAD AND ISOLATE SAVED USER DATA

const ACCOUNTS_KEY = "internhub_accounts_v2";
const SESSION_KEY = "internhub_session_email_v2";

function getStoredData(key, fallback) {
    try {
        let value = JSON.parse(localStorage.getItem(key));
        return value === null ? fallback : value;
    } catch (error) {
        return fallback;
    }
}

function getAccounts() {
    let data = getStoredData(ACCOUNTS_KEY, {});
    return data && typeof data === "object" && !Array.isArray(data) ? data : {};
}

function saveAccounts(accounts) {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

function escHtml(text) {
    return String(text || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

let saved = [];
let upcomingSaved = [];
let applications = [];
let profile = {};
let xp = 0;

function resetState() {
    saved = [];
    upcomingSaved = [];
    applications = [];
    profile = {};
    xp = 0;
}

function clearLegacyKeys() {
    ["saved", "upcomingSaved", "applications", "profile", "xp", "account", "loggedIn"].forEach(function(k) {
        localStorage.removeItem(k);
    });
}

function loadUserSession(email) {
    let accounts = getAccounts();
    let user = email ? accounts[email] : null;

    if (!user) {
        resetState();
        return false;
    }

    saved = Array.isArray(user.saved) ? user.saved.slice() : [];
    upcomingSaved = Array.isArray(user.upcomingSaved) ? user.upcomingSaved.slice() : [];
    applications = Array.isArray(user.applications) ? user.applications.slice() : [];
    profile = user.profile && typeof user.profile === "object" ? Object.assign({}, user.profile) : {};
    xp = Number(user.xp) || 0;
    return true;
}


// SAVE DATA

function saveData() {
    let currentEmail = localStorage.getItem(SESSION_KEY);
    if (!currentEmail) return;

    let accounts = getAccounts();
    if (!accounts[currentEmail]) return;

    accounts[currentEmail].saved = saved;
    accounts[currentEmail].upcomingSaved = upcomingSaved;
    accounts[currentEmail].applications = applications;
    accounts[currentEmail].profile = profile;
    accounts[currentEmail].xp = xp;
    saveAccounts(accounts);
}


// =====================================
// LOGIN AND SIGNUP
// =====================================

let authModeType = "login";

function authMode(mode) {
    authModeType = mode;

    document.getElementById("authTitle").textContent =
        mode === "login" ? "Welcome back!" : "Create your account";

    document.getElementById("authSubtitle").textContent =
        mode === "login"
            ? "Log in to continue your journey."
            : "Join InternHub and explore opportunities.";

    document.getElementById("authNameLabel").classList.toggle(
        "hidden",
        mode === "login"
    );

    document.getElementById("authName").required = mode === "signup";

    document.getElementById("loginTab").classList.toggle(
        "active",
        mode === "login"
    );

    document.getElementById("signupTab").classList.toggle(
        "active",
        mode === "signup"
    );

    document.querySelector(".auth-submit").textContent =
        mode === "login" ? "Login ↗" : "Create account ↗";

    document.getElementById("authMessage").textContent = "";
}


// HANDLE LOGIN FORM

document.getElementById("authForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let email = document.getElementById("authEmail").value.trim().toLowerCase();
    let password = document.getElementById("authPassword").value;
    let accounts = getAccounts();

    clearLegacyKeys();

    if (authModeType === "signup") {
        let name = document.getElementById("authName").value.trim();

        if (name === "") {
            document.getElementById("authMessage").textContent =
                "Please enter your name.";
            return;
        }

        if (accounts[email]) {
            document.getElementById("authMessage").textContent =
                "An account with this email already exists.";
            return;
        }

        resetState();
        accounts[email] = {
            name: name,
            email: email,
            password: password,
            saved: [],
            upcomingSaved: [],
            applications: [],
            profile: {
                fullName: name,
                email: email
            },
            xp: 0
        };

        saveAccounts(accounts);
        localStorage.setItem(SESSION_KEY, email);
        loadUserSession(email);

    } else {
        let account = accounts[email];
        if (!account || account.password !== password) {
            document.getElementById("authMessage").textContent =
                "Incorrect email or password.";
            return;
        }

        localStorage.setItem(SESSION_KEY, email);
        loadUserSession(email);
        if (!profile.fullName) {
            profile.fullName = account.name;
            saveData();
        }
    }

    document.getElementById("authMessage").textContent = "";
    document.getElementById("saveMessage").textContent = "";
    document.getElementById("profileForm").classList.add("hidden");
    document.getElementById("authForm").reset();

    updateDashboard();
    showPage("dashboard");
});


// LOGOUT

function logout() {
    localStorage.removeItem(SESSION_KEY);
    resetState();
    document.getElementById("saveMessage").textContent = "";
    authMode("login");
    showPage("login");
}


// =====================================
// NAVIGATION
// =====================================

function showPage(name) {
    let activeEmail = localStorage.getItem(SESSION_KEY);
    let loggedIn = Boolean(activeEmail && getAccounts()[activeEmail]);

    if (!loggedIn && name !== "login") {
        name = "login";
    }

    document.querySelectorAll(".page").forEach(function(page) {
        page.classList.remove("active");
    });

    document.getElementById(name).classList.add("active");

    document.querySelectorAll(".nav-link").forEach(function(link) {
        link.classList.toggle(
            "active",
            link.dataset.page === name
        );
    });

    document.getElementById("navigation").classList.remove("show");

    document.getElementById("topbar").classList.toggle(
        "hidden",
        name === "login"
    );

    document.querySelector("footer").classList.toggle(
        "hidden",
        name === "login"
    );

    if (name === "dashboard") {
        updateDashboard();
    }

    if (name === "internships") {
        renderInternships();
    }

    if (name === "upcoming") {
        renderUpcoming();
    }

    if (name === "saved") {
        renderSaved();
    }

    if (name === "tracker") {
        renderTracker();
    }

    if (name === "readiness") {
        renderReadiness();
    }

    if (name === "profile") {
        loadProfile();
        updateSocialProfile();
    }

    window.scrollTo(0, 0);
}


function toggleMenu() {
    document.getElementById("navigation").classList.toggle("show");
}


// =====================================
// INTERNSHIP CARDS
// =====================================

function internshipCard(item) {
    let isSaved = saved.includes(item.id);

    return `
        <article class="internship-card">

            <div class="card-top">
                <div class="company-icon">${item.icon}</div>
                <span class="category-tag">${item.category}</span>
            </div>

            <div>
                <h3>${item.role}</h3>
                <p class="company-name">${item.company}</p>
            </div>

            <div class="card-details">
                <span>${item.stipend}</span>
                <span>◷ ${item.duration}</span>
            </div>

            <div class="card-actions">
                <button onclick="toggleSave(${item.id})">
                    ${isSaved ? "♥ Saved" : "♡ Save"}
                </button>

                <button class="apply-btn" onclick="applyInternship(${item.id})">
                    Apply ↗
                </button>
            </div>

        </article>
    `;
}


// SEARCH AND FILTER

function renderInternships() {
    let search = document.getElementById("searchInput").value.toLowerCase();

    let category = document.getElementById("categoryFilter").value;

    let filtered = internships.filter(function(item) {
        let matchSearch =
            item.role.toLowerCase().includes(search) ||
            item.company.toLowerCase().includes(search) ||
            item.category.toLowerCase().includes(search);

        let matchCategory =
            category === "All" || item.category === category;

        return matchSearch && matchCategory;
    });

    document.getElementById("internshipList").innerHTML =
        filtered.length
            ? filtered.map(internshipCard).join("")
            : `<div class="empty-state">No matching internships found.</div>`;
}


// SAVE AND UNSAVE INTERNSHIPS

function toggleSave(id) {
    if (saved.includes(id)) {
        saved = saved.filter(function(item) {
            return item !== id;
        });
        xp = Math.max(0, xp - 5);
    } else {
        saved.push(id);
        xp += 5;
    }

    saveData();
    updateDashboard();

    if (document.getElementById("internships").classList.contains("active")) {
        renderInternships();
    }

    if (document.getElementById("saved").classList.contains("active")) {
        renderSaved();
    }
}


// SAVED PAGE

function renderSaved() {
    let list = internships.filter(function(item) {
        return saved.includes(item.id);
    });

    document.getElementById("savedList").innerHTML =
        list.length
            ? list.map(internshipCard).join("")
            : `<div class="empty-state">You haven't saved any internships yet.</div>`;
}


// =====================================
// APPLY FOR INTERNSHIP
// =====================================

function applyInternship(id) {
    let item = internships.find(function(x) {
        return x.id === id;
    });

    if (!item) return;

    let alreadyApplied = applications.some(function(x) {
        return x.id === id;
    });

    if (alreadyApplied) {
        alert("You have already applied to this internship.");
        return;
    }

    applications.push({
        id: item.id,
        role: item.role,
        company: item.company,
        status: "Applied"
    });

    xp += 20;

    saveData();
    updateDashboard();

    alert("Application added to your tracker!");
}


// =====================================
// UPCOMING OPPORTUNITIES
// =====================================

function renderUpcoming() {
    let html = upcoming.map(function(item) {
        let isSaved = upcomingSaved.includes(item.id);

        return `
            <div class="internship-card upcoming-card">

                <div class="card-top">
                    <div class="company-icon">${item.company.charAt(0)}</div>
                    <span class="category-tag">${item.category}</span>
                </div>

                <h3>${item.role}</h3>

                <p class="company-name">${item.company}</p>

                <div class="upcoming-date">
                    ◷ Expected opening: ${item.date}
                </div>

                <p class="muted">${item.stipend}</p>

                <button class="primary-btn" onclick="saveUpcoming(${item.id})">
                    ${isSaved ? "✓ Saved" : "Save opportunity ♡"}
                </button>

            </div>
        `;
    }).join("");

    document.getElementById("upcomingList").innerHTML = html;
}


function saveUpcoming(id) {
    if (upcomingSaved.includes(id)) {
        upcomingSaved = upcomingSaved.filter(function(x) {
            return x !== id;
        });
        xp = Math.max(0, xp - 5);
    } else {
        upcomingSaved.push(id);
        xp += 5;
    }

    saveData();
    updateDashboard();
    renderUpcoming();
}


// =====================================
// APPLICATION TRACKER
// =====================================

function renderTracker() {
    let html = applications.map(function(item, index) {
        return `
            <div class="tracker-item">

                <div>
                    <h3>${item.role}</h3>
                    <p>${item.company}</p>
                </div>

                <select class="status-select"
                    onchange="changeStatus(${index}, this.value)">

                    <option value="Applied" ${item.status === "Applied" ? "selected" : ""}>
                        Applied
                    </option>

                    <option value="Interview" ${item.status === "Interview" ? "selected" : ""}>
                        Interview
                    </option>

                    <option value="Selected" ${item.status === "Selected" ? "selected" : ""}>
                        Selected
                    </option>

                    <option value="Rejected" ${item.status === "Rejected" ? "selected" : ""}>
                        Rejected
                    </option>

                </select>

            </div>
        `;
    }).join("");

    document.getElementById("applicationList").innerHTML =
        html || `<div class="empty-state">Your applications will appear here.</div>`;

    document.getElementById("trackerCount").textContent =
        applications.length + " applications";
}


function changeStatus(index, status) {
    if (!applications[index]) return;

    applications[index].status = status;

    saveData();
    renderTracker();
}


// =====================================
// PROFILE COMPLETION
// =====================================

function profileCompletion() {
    let fields = [
        "fullName",
        "email",
        "college",
        "degree",
        "branch",
        "year",
        "skills",
        "interests",
        "goal"
    ];

    let filled = fields.filter(function(field) {
        return profile[field] && String(profile[field]).trim() !== "";
    }).length;

    return Math.round((filled / fields.length) * 100);
}


// =====================================
// CAREER READINESS
// =====================================

function readinessScore() {
    let completion = profileCompletion();

    let activity = Math.min(
        applications.length * 5 + saved.length * 3,
        25
    );

    return Math.min(
        100,
        Math.round(completion * 0.75 + activity)
    );
}


function renderReadiness() {
    let score = readinessScore();

    document.getElementById("readinessScore").textContent = score + "%";

    document.getElementById("scoreCircle").style.background =
        `conic-gradient(#22d3ee ${score}%, #252536 ${score}%)`;

    let tasks = [
        [
            "Complete your personal details",
            profile.fullName && profile.email
        ],
        [
            "Add your education information",
            profile.college && profile.degree && profile.year
        ],
        [
            "Add your skills",
            profile.skills
        ],
        [
            "Add your interests",
            profile.interests
        ],
        [
            "Explore internship opportunities",
            saved.length > 0 || applications.length > 0
        ]
    ];

    document.getElementById("readinessTasks").innerHTML =
        tasks.map(function(task) {
            return `
                <div class="task-item">
                    <span>${task[1] ? "✓" : "○"}</span>
                    ${task[0]}
                </div>
            `;
        }).join("");
}


// =====================================
// DASHBOARD
// =====================================

function updateDashboard() {
    document.getElementById("totalApplications").textContent =
        applications.length;

    document.getElementById("totalSaved").textContent =
        saved.length + upcomingSaved.length;

    document.getElementById("totalXP").textContent =
        xp + " XP";

    document.getElementById("profilePercent").textContent =
        profileCompletion() + "%";

    document.getElementById("navUserName").textContent =
        profile.fullName || "Student";

    document.getElementById("featuredInternships").innerHTML =
        internships.slice(0, 3).map(internshipCard).join("");
}


// =====================================
// SOCIAL PROFILE
// =====================================

function updateSocialProfile() {
    document.getElementById("displayName").textContent =
        profile.fullName || "Your Name";

    document.getElementById("displayCollege").textContent =
        profile.college || "Add your college or university";

    document.getElementById("displayGoal").textContent =
        profile.goal || "Your career journey starts here. Add your career goal!";

    document.getElementById("profileAvatar").textContent =
        profile.fullName
            ? profile.fullName.charAt(0).toUpperCase()
            : "S";

    document.getElementById("socialXP").textContent = xp;

    document.getElementById("socialSaved").textContent =
        saved.length + upcomingSaved.length;

    document.getElementById("socialApplied").textContent =
        applications.length;

    let skills = profile.skills
        ? profile.skills.split(",")
        : [];

    let interests = profile.interests
        ? profile.interests.split(",")
        : [];

    let tags = skills.concat(interests)
        .map(function(tag) {
            return tag.trim();
        })
        .filter(function(tag) {
            return tag !== "";
        });

    document.getElementById("profileTags").innerHTML =
        tags.length
            ? tags.map(function(tag) {
                return `<span>${escHtml(tag)}</span>`;
            }).join("")
            : "<span>Add your skills and interests</span>";
}


// SHOW / HIDE PROFILE EDIT FORM

function toggleProfileEdit() {
    document.getElementById("profileForm").classList.toggle("hidden");
}


// LOAD PROFILE DATA INTO FORM

function loadProfile() {
    let fields = [
        "fullName",
        "email",
        "college",
        "degree",
        "branch",
        "year",
        "skills",
        "interests",
        "goal"
    ];

    fields.forEach(function(field) {
        document.getElementById(field).value =
            profile[field] || "";
    });
}


// SAVE PROFILE

document.getElementById("profileForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let fields = [
        "fullName",
        "email",
        "college",
        "degree",
        "branch",
        "year",
        "skills",
        "interests",
        "goal"
    ];

    fields.forEach(function(field) {
        profile[field] = document.getElementById(field).value.trim();
    });

    saveData();

    updateDashboard();
    updateSocialProfile();
    renderReadiness();

    document.getElementById("saveMessage").textContent =
        "Profile updated successfully!";

    document.getElementById("profileForm").classList.add("hidden");
});


// =====================================
// INITIAL PAGE LOAD
// =====================================

clearLegacyKeys();
let initialEmail = localStorage.getItem(SESSION_KEY);
if (initialEmail && loadUserSession(initialEmail)) {
    showPage("dashboard");
} else {
    localStorage.removeItem(SESSION_KEY);
    resetState();
    showPage("login");
}