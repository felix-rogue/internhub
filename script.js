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
        stipend: "₹10,000/month"
    },
    {
        id: 2,
        title: "Data Analyst Intern",
        company: "DataWorks",
        category: "Data Science",
        location: "Hybrid",
        duration: "2 Months",
        stipend: "₹8,000/month"
    },
    {
        id: 3,
        title: "AI/ML Intern",
        company: "FutureAI",
        category: "AI / ML",
        location: "Remote",
        duration: "3 Months",
        stipend: "₹15,000/month"
    },
    {
        id: 4,
        title: "Finance Intern",
        company: "FinEdge",
        category: "Finance",
        location: "On-site",
        duration: "2 Months",
        stipend: "₹12,000/month"
    },
    {
        id: 5,
        title: "Marketing Intern",
        company: "GrowthLabs",
        category: "Marketing",
        location: "Hybrid",
        duration: "3 Months",
        stipend: "₹7,000/month"
    },
    {
        id: 6,
        title: "Web Development Intern",
        company: "CodeCraft",
        category: "Web Development",
        location: "Remote",
        duration: "6 Months",
        stipend: "₹12,000/month"
    }
];

let tasks = [
    "Complete your profile",
    "Add your skills",
    "Explore internships",
    "Save an internship",
    "Apply for an internship",
    "Update your career goals",
    "Prepare your resume"
];

let completed = JSON.parse(localStorage.getItem("completed")) || [];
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
    saved = [];
    applications = [];
    xp = 0;

    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("completed", JSON.stringify(completed));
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

    return `
        <div class="card">

            <h3>${item.title}</h3>

            <p><b>Company:</b> ${item.company}</p>
            <p><b>Location:</b> ${item.location}</p>
            <p><b>Duration:</b> ${item.duration}</p>
            <p><b>Stipend:</b> ${item.stipend}</p>

            <span class="tag">${item.category}</span>

            <div class="card-buttons">

                <button class="save" onclick="saveInternship(${item.id})">
                    ${isSaved ? "Saved ✓" : "Save"}
                </button>

                <button class="apply ${isApplied ? "applied" : ""}" onclick="applyInternship(${item.id})">
                    ${isApplied ? "Applied ✓" : "Apply"}
                </button>

            </div>

        </div>
    `;
}


function renderInternships() {

    let search = document.getElementById("searchInput")?.value.toLowerCase() || "";
    let cat = document.getElementById("category")?.value || "All";

    let box = document.getElementById("internshipCards");

    box.innerHTML = "";

    internships.forEach(function(item) {

        let matchSearch =
            item.title.toLowerCase().includes(search) ||
            item.company.toLowerCase().includes(search) ||
            item.category.toLowerCase().includes(search);

        let matchCat = cat === "All" || item.category === cat;

        if (matchSearch && matchCat) {
            box.innerHTML += internshipCard(item);
        }

    });
}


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
        status: "Applied"
    });

    localStorage.setItem("applications", JSON.stringify(applications));

    earnXP(20);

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

                <h3>${app.title}</h3>

                <p>${app.company}</p>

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

    renderTracker();
}


function removeApplication(index) {

    applications.splice(index, 1);

    localStorage.setItem("applications", JSON.stringify(applications));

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

function renderTasks() {

    let box = document.getElementById("tasks");

    box.innerHTML = "";

    tasks.forEach(function(task, index) {

        let isDone = completed.includes(index);

        box.innerHTML += `
            <div class="task">

                <label>

                    <input type="checkbox"
                        ${isDone ? "checked" : ""}
                        onchange="completeTask(${index}, this.checked)">

                    ${task}

                </label>

            </div>
        `;
    });

    updateReadiness();
}


function completeTask(index, checked) {

    if (checked && !completed.includes(index)) {

        completed.push(index);
        earnXP(15);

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
}


/* ==============================
   PROFILE
   ============================== */

function renderProfile() {

    let p = user.profile || {};

    document.getElementById("profileName").textContent = user.name;

    document.getElementById("profileStatus").textContent =
        p.status || "Profile";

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
   START
   ============================== */

applyTheme();

if (user && user.onboarded) {
    openWebsite();
}
