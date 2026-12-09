/* ==============================
   INTERNHUB
   ============================== */

let user = JSON.parse(localStorage.getItem("user")) || null;

let internships = [
    {
        id: 1,
        title: "Frontend Developer Intern",
        company: "TechNova",
        category: "Web Development",
        location: "Remote",
        duration: "3 Months",
        stipend: "₹10,000/month",
        badgeColor: "#5b55e7",
        description: "Build responsive user interfaces, collaborate with UI designers, and implement interactive components for our web platform.",
        skills: ["HTML5", "CSS3", "JavaScript", "Responsive Design"]
    },
    {
        id: 2,
        title: "Data Analyst Intern",
        company: "DataWorks",
        category: "Data Science",
        location: "Hybrid",
        duration: "2 Months",
        stipend: "₹8,000/month",
        badgeColor: "#0ea5e9",
        description: "Clean and analyze datasets, build visual dashboards, and help product teams turn raw metrics into actionable insights.",
        skills: ["Python", "SQL", "Excel", "Data Visualization"]
    },
    {
        id: 3,
        title: "AI/ML Intern",
        company: "FutureAI",
        category: "AI / ML",
        location: "Remote",
        duration: "3 Months",
        stipend: "₹15,000/month",
        badgeColor: "#8b5cf6",
        description: "Train and evaluate machine learning models, experiment with NLP pipelines, and assist engineers with dataset preprocessing.",
        skills: ["Python", "Machine Learning", "NumPy", "Pandas"]
    },
    {
        id: 4,
        title: "Finance Intern",
        company: "FinEdge",
        category: "Finance",
        location: "On-site",
        duration: "2 Months",
        stipend: "₹12,000/month",
        badgeColor: "#10b981",
        description: "Assist the corporate finance team with budgeting, financial modeling, market research, and weekly performance reports.",
        skills: ["Financial Modeling", "Excel", "Accounting", "Research"]
    },
    {
        id: 5,
        title: "Marketing Intern",
        company: "GrowthLabs",
        category: "Marketing",
        location: "Hybrid",
        duration: "3 Months",
        stipend: "₹7,000/month",
        badgeColor: "#f59e0b",
        description: "Plan social media campaigns, write engaging copy, track campaign analytics, and support student outreach initiatives.",
        skills: ["Content Writing", "Social Media", "SEO", "Analytics"]
    },
    {
        id: 6,
        title: "Web Development Intern",
        company: "CodeCraft",
        category: "Web Development",
        location: "Remote",
        duration: "6 Months",
        stipend: "₹12,000/month",
        badgeColor: "#ec4899",
        description: "Work on full-stack web features, fix UI bugs, optimize page performance, and integrate REST APIs with modern web tools.",
        skills: ["HTML", "CSS", "JavaScript", "Git & GitHub"]
    }
];

let tasks = [
    "Complete your profile",
    "Add your skills",
    "Explore internships",
    "Save an internship",
    "Apply for an internship",
    "Update your career goals",
    "Add education details"
];

let completed = JSON.parse(localStorage.getItem("completed")) || [];
let awardedTasks = JSON.parse(localStorage.getItem("awardedTasks")) || completed.slice();
let exploredInternships = localStorage.getItem("exploredInternships") === "true";
let saved = JSON.parse(localStorage.getItem("saved")) || [];
let applications = JSON.parse(localStorage.getItem("applications")) || [];
let xp = Number(localStorage.getItem("xp")) || 0;

function escapeHtml(text) {
    return String(text ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}


/* ==============================
   AUTHENTICATION
   ============================== */

function showAuth(type) {

    document.getElementById("loginForm").classList.toggle("hidden", type !== "login");
    document.getElementById("signupForm").classList.toggle("hidden", type !== "signup");

    document.getElementById("loginTab").classList.toggle("active", type === "login");
    document.getElementById("signupTab").classList.toggle("active", type === "signup");
}


function signup() {

    let name = document.getElementById("signupName").value.trim();
    let email = document.getElementById("signupEmail").value.trim();
    let pass = document.getElementById("signupPassword").value;
    let confirm = document.getElementById("signupConfirm").value;

    if (!name || !email || !pass || !confirm) {
        alert("Please fill in all required fields.");
        return;
    }

    if (pass !== confirm) {
        alert("Passwords do not match.");
        return;
    }

    if (pass.length < 6) {
        alert("Password must contain at least 6 characters.");
        return;
    }

    user = {
        name: name,
        email: email,
        password: pass,
        profile: {},
        onboarded: false
    };

    completed = [];
    awardedTasks = [];
    exploredInternships = false;
    saved = [];
    applications = [];
    xp = 0;

    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("completed", JSON.stringify(completed));
    localStorage.setItem("awardedTasks", JSON.stringify(awardedTasks));
    localStorage.setItem("exploredInternships", "false");
    localStorage.setItem("saved", JSON.stringify(saved));
    localStorage.setItem("applications", JSON.stringify(applications));
    localStorage.setItem("xp", xp);

    document.getElementById("auth").classList.add("hidden");
    document.getElementById("onboarding").classList.remove("hidden");

    nextStep(1);
}


function login() {

    let email = document.getElementById("loginEmail").value.trim();
    let pass = document.getElementById("loginPassword").value;

    let data = JSON.parse(localStorage.getItem("user"));

    if (!data) {
        alert("No account found. Please sign up first.");
        return;
    }

    if (email !== data.email || pass !== data.password) {
        alert("Incorrect email or password.");
        return;
    }

    user = data;

    if (!user.onboarded) {
        document.getElementById("auth").classList.add("hidden");
        document.getElementById("onboarding").classList.remove("hidden");
        nextStep(1);
    } else {
        openWebsite();
    }
}


function logout() {

    user = null;

    document.getElementById("main").classList.add("hidden");
    document.getElementById("auth").classList.remove("hidden");

    document.getElementById("loginEmail").value = "";
    document.getElementById("loginPassword").value = "";

    showAuth("login");
}


/* ==============================
   ONBOARDING
   ============================== */

let status = "";


function chooseStatus(value) {

    status = value;

    let buttons = document.querySelectorAll(".choice-grid button");

    buttons.forEach(function(button) {
        button.classList.toggle("selected", button.textContent.includes(value));
    });
}


function nextStep(num) {

    for (let i = 1; i <= 4; i++) {
        document.getElementById("step" + i).classList.add("hidden");
    }

    document.getElementById("step" + num).classList.remove("hidden");

    document.getElementById("stepText").textContent = "Step " + num + " of 4";

    document.getElementById("progressBar").style.width = (num * 25) + "%";
}


function finishOnboarding() {

    if (!status) {
        status = "Other";
    }

    let profile = {

        status: status,

        age: document.getElementById("pAge").value,
        location: document.getElementById("pLocation").value,
        bio: document.getElementById("pBio").value,

        school: document.getElementById("pSchool").value,
        class10: document.getElementById("pClass10").value,
        class12: document.getElementById("pClass12").value,

        college: document.getElementById("pCollege").value,
        degree: document.getElementById("pDegree").value,
        branch: document.getElementById("pBranch").value,
        year: document.getElementById("pYear").value,
        graduation: document.getElementById("pGrad").value,

        skills: document.getElementById("pSkills").value,
        interests: document.getElementById("pInterests").value,
        roles: document.getElementById("pRoles").value,
        goals: document.getElementById("pGoals").value,
        work: document.getElementById("pWork").value
    };

    user.profile = profile;
    user.onboarded = true;

    localStorage.setItem("user", JSON.stringify(user));

    document.getElementById("onboarding").classList.add("hidden");

    openWebsite();
}


/* ==============================
   OPEN WEBSITE
   ============================== */

function openWebsite() {

    document.getElementById("auth").classList.add("hidden");
    document.getElementById("onboarding").classList.add("hidden");
    document.getElementById("main").classList.remove("hidden");

    autoUpdateTasks();
    updateDashboard();
    renderInternships();
    renderSaved();
    renderTracker();
    renderTasks();
    renderProfile();

    page("dashboard");
}


/* ==============================
   NAVIGATION
   ============================== */

function page(name) {

    let pages = document.querySelectorAll(".page");

    pages.forEach(function(p) {
        p.classList.add("hidden");
    });

    document.getElementById(name).classList.remove("hidden");

    let navButtons = document.querySelectorAll("#nav button");

    navButtons.forEach(function(btn) {
        let onclickAttr = btn.getAttribute("onclick") || "";
        btn.classList.toggle("active", onclickAttr === "page('" + name + "')");
    });

    document.getElementById("nav").classList.remove("show");

    if (name === "internships" && !exploredInternships) {
        exploredInternships = true;
        localStorage.setItem("exploredInternships", "true");
        autoUpdateTasks();
    } else if (name === "career") {
        autoUpdateTasks();
    }
}


function toggleMenu() {
    document.getElementById("nav").classList.toggle("show");
}


/* ==============================
   DASHBOARD
   ============================== */

function animateCount(id, target) {
    let el = document.getElementById(id);
    if (!el) return;

    let start = Number(el.textContent) || 0;
    if (start === target) {
        el.textContent = target;
        return;
    }

    let startTime = performance.now();
    let duration = 350;

    function step(now) {
        let progress = Math.min((now - startTime) / duration, 1);
        el.textContent = Math.round(start + (target - start) * progress);
        if (progress < 1) {
            requestAnimationFrame(step);
        }
    }

    requestAnimationFrame(step);
}

function updateDashboard() {

    document.getElementById("welcome").innerHTML =
        "Welcome, " + escapeHtml(user.name) + "! <span class=\"wave\">👋</span>";

    animateCount("totalApps", applications.length);
    animateCount("savedCount", saved.length);
    animateCount("xp", xp);
    animateCount("level", Math.floor(xp / 100) + 1);

    let box = document.getElementById("recommended");

    box.innerHTML = "";

    let p = user.profile || {};
    let queryText = [p.interests, p.skills, p.roles, p.work]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

    let recommended = internships.slice().sort(function(a, b) {
        function score(item) {
            if (!queryText) return 0;
            let text = (item.title + " " + item.category + " " + item.location).toLowerCase();
            return queryText.split(/[\s,]+/).reduce(function(acc, word) {
                return word.length > 1 && text.includes(word) ? acc + 1 : acc;
            }, 0);
        }
        return score(b) - score(a);
    });

    recommended.slice(0, 3).forEach(function(item) {
        box.innerHTML += internshipCard(item);
    });
}


/* ==============================
   INTERNSHIPS
   ============================== */

function internshipCard(item) {

    let isSaved = saved.includes(item.id);
    let isApplied = applications.some(function(x) {
        return x.id === item.id;
    });
    let initial = item.company ? item.company.charAt(0).toUpperCase() : "I";
    let color = item.badgeColor || "#5b55e7";

    return `
        <div class="card">

            <div class="card-header">
                <div class="company-badge" style="background: ${color};">${initial}</div>
                <h3>${item.title}</h3>
            </div>

            <p><b>Company:</b> ${item.company}</p>
            <p><b>Location:</b> ${item.location}</p>
            <p><b>Duration:</b> ${item.duration}</p>
            <p><b>Stipend:</b> ${item.stipend}</p>

            <span class="tag">${item.category}</span>

            <div class="card-buttons">

                <button class="save" onclick="saveInternship(${item.id})">
                    ${isSaved ? "Saved ✓" : "Save"}
                </button>

                <button class="details" onclick="openDetails(${item.id})">
                    View Details
                </button>

                <button class="apply ${isApplied ? "applied" : ""}" onclick="applyInternship(${item.id})">
                    ${isApplied ? "Applied ✓" : "Apply"}
                </button>

            </div>

        </div>
    `;
}


function parseNumeric(text) {
    return Number(String(text || "").replace(/[^0-9]/g, "")) || 0;
}

function renderInternships() {

    let search = document.getElementById("searchInput")?.value.toLowerCase() || "";
    let cat = document.getElementById("category")?.value || "All";
    let workMode = document.getElementById("workMode")?.value || "All";
    let sortBy = document.getElementById("sortBy")?.value || "default";

    let box = document.getElementById("internshipCards");

    box.innerHTML = "";

    let filtered = internships.filter(function(item) {
        let matchSearch =
            item.title.toLowerCase().includes(search) ||
            item.company.toLowerCase().includes(search) ||
            item.category.toLowerCase().includes(search);

        let matchCat = cat === "All" || item.category === cat;
        let matchMode = workMode === "All" || item.location === workMode;

        return matchSearch && matchCat && matchMode;
    });

    if (sortBy === "stipend-desc") {
        filtered.sort(function(a, b) {
            return parseNumeric(b.stipend) - parseNumeric(a.stipend);
        });
    } else if (sortBy === "stipend-asc") {
        filtered.sort(function(a, b) {
            return parseNumeric(a.stipend) - parseNumeric(b.stipend);
        });
    } else if (sortBy === "duration-asc") {
        filtered.sort(function(a, b) {
            return parseNumeric(a.duration) - parseNumeric(b.duration);
        });
    }

    filtered.forEach(function(item) {
        box.innerHTML += internshipCard(item);
    });

    if (!box.innerHTML) {
        box.innerHTML = "<p>No internships match your search or filters.</p>";
    }
}


function openDetails(id) {

    let item = internships.find(function(x) {
        return x.id === id;
    });

    if (!item) return;

    let isApplied = applications.some(function(x) {
        return x.id === item.id;
    });
    let isSaved = saved.includes(item.id);
    let initial = item.company ? item.company.charAt(0).toUpperCase() : "I";
    let color = item.badgeColor || "#5b55e7";

    let skillsHtml = (item.skills || []).map(function(skill) {
        return `<span class="skill-chip">${escapeHtml(skill)}</span>`;
    }).join("");

    document.getElementById("modalContent").innerHTML = `
        <div class="card-header">
            <div class="company-badge" style="background: ${color};">${initial}</div>
            <div>
                <h2>${escapeHtml(item.title)}</h2>
                <p><b>${escapeHtml(item.company)}</b> &bull; ${escapeHtml(item.location)}</p>
            </div>
        </div>

        <span class="tag">${escapeHtml(item.category)}</span>

        <p class="modal-desc">${escapeHtml(item.description || "")}</p>

        <p><b>Duration:</b> ${escapeHtml(item.duration)} &nbsp;|&nbsp; <b>Stipend:</b> ${escapeHtml(item.stipend)}</p>

        <p style="margin-top: 14px;"><b>Required Skills:</b></p>
        <div class="modal-skills">${skillsHtml}</div>

        <div class="card-buttons">
            <button class="save" onclick="saveInternship(${item.id}); openDetails(${item.id});">
                ${isSaved ? "Saved ✓" : "Save"}
            </button>
            <button class="apply ${isApplied ? "applied" : ""}" onclick="applyInternship(${item.id}); openDetails(${item.id});">
                ${isApplied ? "Applied ✓" : "Apply Now"}
            </button>
        </div>
    `;

    document.getElementById("detailsModal").classList.remove("hidden");
}


function closeDetails(event) {

    if (event && event.target !== document.getElementById("detailsModal")) {
        return;
    }

    document.getElementById("detailsModal").classList.add("hidden");
}


document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
        closeDetails();
    }
});


/* ==============================
   SAVE INTERNSHIP
   ============================== */

function saveInternship(id) {

    if (saved.includes(id)) {
        saved = saved.filter(function(x) {
            return x !== id;
        });
    } else {
        saved.push(id);
        earnXP(10);
    }

    localStorage.setItem("saved", JSON.stringify(saved));

    autoUpdateTasks();
    renderInternships();
    renderSaved();
    updateDashboard();
}


function renderSaved() {

    let box = document.getElementById("savedCards");

    box.innerHTML = "";

    if (saved.length === 0) {
        box.innerHTML = "<p>No internships saved yet.</p>";
        return;
    }

    saved.forEach(function(id) {

        let item = internships.find(function(x) {
            return x.id === id;
        });

        if (item) {
            box.innerHTML += internshipCard(item);
        }

    });
}


/* ==============================
   APPLY
   ============================== */

function applyInternship(id) {

    let item = internships.find(function(x) {
        return x.id === id;
    });

    if (applications.some(function(x) {
        return x.id === id;
    })) {
        alert("You have already applied for this internship.");
        return;
    }

    applications.push({
        id: item.id,
        title: item.title,
        company: item.company,
        status: "Applied",
        appliedDate: new Date().toLocaleDateString(),
        notes: ""
    });

    localStorage.setItem("applications", JSON.stringify(applications));

    earnXP(20);

    autoUpdateTasks();
    renderTracker();
    renderInternships();
    renderSaved();
    updateDashboard();

    alert("Application added to your tracker!");
}


/* ==============================
   APPLICATION TRACKER
   ============================== */

function renderTracker() {

    let box = document.getElementById("trackerCards");

    box.innerHTML = "";

    if (applications.length === 0) {
        box.innerHTML = "<p>You haven't applied to any internships yet.</p>";
        return;
    }

    applications.forEach(function(app, index) {

        box.innerHTML += `
            <div class="tracker-card">

                <h3>${escapeHtml(app.title)}</h3>

                <p>${escapeHtml(app.company)}</p>
                <p class="tracker-meta">Applied on: ${escapeHtml(app.appliedDate || "Recently")}</p>

                <label>Application Status:</label>

                <select onchange="changeStatus(${index}, this.value)">

                    <option ${app.status === "Applied" ? "selected" : ""}>
                        Applied
                    </option>

                    <option ${app.status === "Under Review" ? "selected" : ""}>
                        Under Review
                    </option>

                    <option ${app.status === "Interview" ? "selected" : ""}>
                        Interview
                    </option>

                    <option ${app.status === "Selected" ? "selected" : ""}>
                        Selected
                    </option>

                    <option ${app.status === "Rejected" ? "selected" : ""}>
                        Rejected
                    </option>

                </select>

                <textarea class="tracker-notes" placeholder="Add notes (e.g. HR round on Monday)..." onchange="saveNote(${index}, this.value)">${escapeHtml(app.notes || "")}</textarea>

                <button onclick="removeApplication(${index})">
                    Remove
                </button>

            </div>
        `;
    });
}


function changeStatus(index, value) {

    applications[index].status = value;

    localStorage.setItem("applications", JSON.stringify(applications));

    autoUpdateTasks();
    renderTracker();
}


function saveNote(index, value) {

    applications[index].notes = value;

    localStorage.setItem("applications", JSON.stringify(applications));
}


function removeApplication(index) {

    applications.splice(index, 1);

    localStorage.setItem("applications", JSON.stringify(applications));

    autoUpdateTasks();
    renderTracker();
    renderInternships();
    renderSaved();
    updateDashboard();
}


/* ==============================
   XP SYSTEM
   ============================== */

function earnXP(amount) {

    xp += amount;

    localStorage.setItem("xp", xp);

    updateDashboard();

    ["xp", "level"].forEach(function(id) {
        let el = document.getElementById(id);
        if (el) {
            el.classList.remove("xp-pop");
            void el.offsetWidth;
            el.classList.add("xp-pop");
        }
    });

    let toast = document.createElement("div");
    toast.className = "xp-toast";
    toast.textContent = "+" + amount + " XP!";
    document.body.appendChild(toast);

    setTimeout(function() {
        toast.remove();
    }, 2000);
}


/* ==============================
   CAREER TASKS
   ============================== */

function autoUpdateTasks() {
    if (!user) return;

    let p = user.profile || {};
    let autoRules = [
        Boolean((p.age && String(p.age).trim()) && (p.location && p.location.trim()) && (p.bio && p.bio.trim())),
        Boolean(p.skills && p.skills.trim()),
        Boolean(exploredInternships),
        saved.length > 0,
        applications.length > 0,
        Boolean(p.goals && p.goals.trim()),
        Boolean((p.college && p.college.trim()) || (p.school && p.school.trim()) || (p.degree && p.degree.trim()))
    ];

    let newCompleted = [];

    autoRules.forEach(function(isMet, index) {
        if (isMet) {
            newCompleted.push(index);
            if (!awardedTasks.includes(index)) {
                awardedTasks.push(index);
                earnXP(15);
            }
        }
    });

    completed = newCompleted;
    localStorage.setItem("completed", JSON.stringify(completed));
    localStorage.setItem("awardedTasks", JSON.stringify(awardedTasks));

    renderTasks();
}


function renderTasks() {

    let box = document.getElementById("tasks");
    let taskTargets = ["profile", "profile", "internships", "internships", "internships", "profile", "profile"];

    box.innerHTML = "";

    tasks.forEach(function(task, index) {

        let isDone = completed.includes(index);
        let badgeText = isDone ? "Auto ✓" : "+15 XP";
        let targetPage = taskTargets[index] || "dashboard";

        box.innerHTML += `
            <div class="task ${isDone ? "done" : ""}" style="animation-delay: ${index * 0.05}s;" onclick="page('${targetPage}')">

                <div class="task-left">
                    <span class="task-icon">${isDone ? "✓" : "○"}</span>
                    <span>${escapeHtml(task)}</span>
                </div>

                <span class="task-badge">${badgeText}</span>

            </div>
        `;
    });

    updateReadiness();
}


function completeTask(index, checked) {

    if (checked && !completed.includes(index)) {

        completed.push(index);
        if (!awardedTasks.includes(index)) {
            awardedTasks.push(index);
            localStorage.setItem("awardedTasks", JSON.stringify(awardedTasks));
            earnXP(15);
        }

    } else if (!checked) {

        completed = completed.filter(function(x) {
            return x !== index;
        });
    }

    localStorage.setItem("completed", JSON.stringify(completed));

    renderTasks();
}


function updateReadiness() {

    let percent = Math.round((completed.length / tasks.length) * 100);

    document.getElementById("readinessPercent").textContent = percent + "%";
    document.getElementById("readinessBar").style.width = percent + "%";

    let ring = document.getElementById("readinessRing");
    if (ring) {
        let circumference = 263.89;
        ring.style.strokeDashoffset = circumference - (percent / 100) * circumference;
    }

    let statusEl = document.getElementById("readinessStatus");
    if (statusEl) {
        if (percent === 100) {
            statusEl.textContent = "Career Ready 🚀";
        } else if (percent >= 70) {
            statusEl.textContent = "Almost Ready!";
        } else if (percent >= 35) {
            statusEl.textContent = "Building Momentum";
        } else {
            statusEl.textContent = "Getting Started";
        }
    }

    let graphEl = document.getElementById("readinessGraph");
    if (graphEl) {
        let p = (user && user.profile) ? user.profile : {};
        let profileFields = [
            p.age, p.location, p.bio,
            p.school, p.class10, p.class12,
            p.college, p.degree, p.branch, p.year, p.graduation,
            p.skills, p.interests, p.roles, p.goals, p.work
        ];
        let filledFields = profileFields.filter(function(val) {
            return val && String(val).trim() !== "";
        }).length;

        let profilePct = Math.round((filledFields / profileFields.length) * 100);
        let explorePct = Math.min(100, Math.round((((exploredInternships ? 1 : 0) + saved.length) / (1 + internships.length)) * 100));
        let appsPct = Math.min(100, Math.round((applications.length / internships.length) * 100));

        let groups = [
            { label: "Profile & Goals", pct: profilePct },
            { label: "Exploration", pct: explorePct },
            { label: "Applications", pct: appsPct }
        ];

        graphEl.innerHTML = groups.map(function(g) {
            return `
                <div class="graph-item">
                    <div class="graph-label">
                        <span>${g.label}</span>
                        <b>${g.pct}%</b>
                    </div>
                    <div class="graph-track">
                        <div class="graph-fill" style="width: ${g.pct}%;"></div>
                    </div>
                </div>
            `;
        }).join("");
    }
}


/* ==============================
   PROFILE
   ============================== */

function renderProfile() {

    let p = user.profile || {};

    document.getElementById("profileName").textContent = user.name;

    document.getElementById("profileStatus").textContent =
        p.status || "Profile";

    let profileFields = [
        p.age, p.location, p.bio,
        p.school, p.class10, p.class12,
        p.college, p.degree, p.branch, p.year, p.graduation,
        p.skills, p.interests, p.roles, p.goals, p.work
    ];
    let filledCount = profileFields.filter(function(val) {
        return val && String(val).trim() !== "";
    }).length;
    let profilePercent = Math.round((filledCount / profileFields.length) * 100);

    let percentEl = document.getElementById("profilePercent");
    let barEl = document.getElementById("profileBar");
    if (percentEl) percentEl.textContent = profilePercent + "%";
    if (barEl) barEl.style.width = profilePercent + "%";

    let box = document.getElementById("profileDetails");

    box.innerHTML = `
        <div class="profile-detail">

            <h3>Basic Information</h3>

            <p><b>Name:</b> ${escapeHtml(user.name)}</p>
            <p><b>Email:</b> ${escapeHtml(user.email)}</p>
            <p><b>Status:</b> ${escapeHtml(p.status) || "Not provided"}</p>
            <p><b>Age:</b> ${escapeHtml(p.age) || "Not provided"}</p>
            <p><b>Location:</b> ${escapeHtml(p.location) || "Not provided"}</p>
            <p><b>About:</b> ${escapeHtml(p.bio) || "Not provided"}</p>

        </div>

        <div class="profile-detail">

            <h3>Education</h3>

            <p><b>School:</b> ${escapeHtml(p.school) || "Not provided"}</p>
            <p><b>Class 10:</b> ${escapeHtml(p.class10) || "Not provided"}</p>
            <p><b>Class 12:</b> ${escapeHtml(p.class12) || "Not provided"}</p>
            <p><b>College:</b> ${escapeHtml(p.college) || "Not provided"}</p>
            <p><b>Degree:</b> ${escapeHtml(p.degree) || "Not provided"}</p>
            <p><b>Branch:</b> ${escapeHtml(p.branch) || "Not provided"}</p>
            <p><b>Year:</b> ${escapeHtml(p.year) || "Not provided"}</p>
            <p><b>Graduation:</b> ${escapeHtml(p.graduation) || "Not provided"}</p>

        </div>

        <div class="profile-detail">

            <h3>Career Information</h3>

            <p><b>Skills:</b> ${escapeHtml(p.skills) || "Not provided"}</p>
            <p><b>Interests:</b> ${escapeHtml(p.interests) || "Not provided"}</p>
            <p><b>Preferred roles:</b> ${escapeHtml(p.roles) || "Not provided"}</p>
            <p><b>Career goal:</b> ${escapeHtml(p.goals) || "Not provided"}</p>
            <p><b>Work preference:</b> ${escapeHtml(p.work) || "Not provided"}</p>

        </div>
    `;
}


/* ==============================
   EDIT PROFILE
   ============================== */

function editProfile() {

    let p = user.profile || {};

    let name = prompt("Enter your name:", user.name);

    if (name === null || name.trim() === "") {
        return;
    }

    user.name = name.trim();

    p.age = prompt("Age:", p.age || "") || "";
    p.location = prompt("Location:", p.location || "") || "";
    p.bio = prompt("About you:", p.bio || "") || "";

    p.school = prompt("School:", p.school || "") || "";
    p.class10 = prompt("Class 10 marks:", p.class10 || "") || "";
    p.class12 = prompt("Class 12 marks:", p.class12 || "") || "";

    p.college = prompt("College:", p.college || "") || "";
    p.degree = prompt("Degree:", p.degree || "") || "";
    p.branch = prompt("Branch:", p.branch || "") || "";
    p.year = prompt("Current year:", p.year || "") || "";
    p.graduation = prompt("Graduation year:", p.graduation || "") || "";

    p.skills = prompt("Skills:", p.skills || "") || "";
    p.interests = prompt("Interests:", p.interests || "") || "";
    p.roles = prompt("Preferred roles:", p.roles || "") || "";
    p.goals = prompt("Career goal:", p.goals || "") || "";
    p.work = prompt("Work preference:", p.work || "") || "";

    user.profile = p;

    localStorage.setItem("user", JSON.stringify(user));

    autoUpdateTasks();
    renderProfile();
    updateDashboard();

    alert("Profile updated!");
}


/* ==============================
   THEME (DARK / LIGHT)
   ============================== */

function applyTheme() {
    let isDark = localStorage.getItem("theme") === "dark";
    document.body.classList.toggle("dark", isDark);

    let btn = document.getElementById("themeToggle");
    if (btn) {
        btn.textContent = isDark ? "☀️ Light" : "🌙 Dark";
    }
}

function toggleTheme() {
    let isDark = !document.body.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    applyTheme();
}


/* ==============================
   3D CARD TILT INTERACTION
   ============================== */

function init3DTilt() {
    document.addEventListener("mousemove", function(e) {
        let card = e.target.closest(".card, .stat, .hero");
        if (!card) return;

        let rect = card.getBoundingClientRect();
        let x = (e.clientX - rect.left) / rect.width - 0.5;
        let y = (e.clientY - rect.top) / rect.height - 0.5;

        let intensity = card.classList.contains("hero") ? 6 : 12;
        let rotateX = (-y * intensity).toFixed(2);
        let rotateY = (x * intensity).toFixed(2);

        card.style.transform =
            "perspective(900px) rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg) translateY(-6px)";
    });

    document.addEventListener("mouseout", function(e) {
        let card = e.target.closest(".card, .stat, .hero");
        if (card && !card.contains(e.relatedTarget)) {
            card.style.transform = "";
        }
    });
}


/* ==============================
   START
   ============================== */

applyTheme();
init3DTilt();

if (user && user.onboarded) {
    openWebsite();
}
