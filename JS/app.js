/* InternHub - Student Application Engine (app.js) */
(function () {
    "use strict";

    var DB_KEY = "internhub_db_v1", THEME_KEY = "internhub_theme_v1", memDB = null;
    var SKILLS = ["HTML & CSS", "JavaScript", "Python", "C / C++", "SQL", "Git & GitHub", "React", "Node.js", "Figma", "Statistics", "Excel", "Problem Solving"];

    function job(id, company, role, cat, stipend, dur, loc, mode, deadline, elig, skills, trust, url, desc) {
        return { id: id, company: company, role: role, category: cat, stipend: stipend, duration: dur, location: loc, mode: mode, deadline: deadline, eligible: elig, skills: skills, trust: trust, applyUrl: url, description: desc };
    }

    var PORTALS = [
        job("p-1", "Zoho", "Software Developer Internships", "Software Engineering", "Paid (Company Standard)", "3–6 Months", "Chennai / India", "On-site", "Rolling", ["B.Tech - 1st Year", "B.Tech - 2nd Year", "B.Tech - 3rd Year", "B.Tech - 4th Year"], ["C / C++", "JavaScript", "HTML & CSS", "Problem Solving"], "Verified Official", "https://www.zoho.com/", "Explore Zoho's official student internship and fresher engineering roles."),
        job("p-2", "Google", "STEP & Software Engineering Intern", "Software Engineering", "Paid (Company Standard)", "10–12 Weeks", "Bengaluru / Hyderabad", "Hybrid", "Seasonal", ["B.Tech - 1st Year", "B.Tech - 2nd Year", "B.Tech - 3rd Year"], ["Python", "C / C++", "Git & GitHub", "Problem Solving"], "Verified Official", "https://www.google.com/", "Official Google student portal for STEP (1st/2nd year) and SWE internships."),
        job("p-3", "Microsoft", "University & Student Internships", "Software Engineering", "Paid (Company Standard)", "2–6 Months", "Hyderabad / Bengaluru", "Hybrid", "Seasonal", ["B.Tech - 2nd Year", "B.Tech - 3rd Year", "B.Tech - 4th Year"], ["C / C++", "Python", "Git & GitHub", "Problem Solving"], "Verified Official", "https://www.microsoft.com/", "Official Microsoft University Recruiting portal for software, data, and PM interns."),
        job("p-4", "Atlassian", "Software & Product Internships", "Frontend Web", "Paid (Company Standard)", "2–6 Months", "Bengaluru / Remote", "Hybrid", "Seasonal", ["B.Tech - 2nd Year", "B.Tech - 3rd Year"], ["HTML & CSS", "JavaScript", "React", "Git & GitHub"], "Verified Official", "https://www.atlassian.com/", "Official Atlassian student careers page for engineering and frontend internships."),
        job("p-5", "Infosys InStep", "Global Internship Program", "Data Analyst", "Paid (Company Standard)", "2–6 Months", "Bengaluru / Remote", "Hybrid", "Rolling", ["B.Tech - 2nd Year", "B.Tech - 3rd Year", "B.Tech - 4th Year", "BCA / B.Sc (CS / IT)"], ["Python", "SQL", "Statistics", "Problem Solving"], "Verified Official", "https://www.infosys.com/", "Infosys's flagship global student internship across AI, data, and software."),
        job("p-6", "TCS", "India Student & Fresher Programs", "Software Engineering", "Paid (Company Standard)", "2–6 Months", "Pan India", "On-site", "Seasonal", ["B.Tech - 3rd Year", "B.Tech - 4th Year", "BCA / B.Sc (CS / IT)"], ["C / C++", "Python", "SQL", "Problem Solving"], "Verified Official", "https://www.tcs.com/", "Official TCS India careers portal for student drives, CodeVita, and internships."),
        job("p-7", "Flipkart", "Engineering & Product Internships", "Business / Product", "Paid (Company Standard)", "2–6 Months", "Bengaluru", "Hybrid", "Seasonal", ["B.Tech - 2nd Year", "B.Tech - 3rd Year", "B.Tech - 4th Year"], ["SQL", "Excel", "Problem Solving", "Python"], "Verified Official", "https://www.flipkart.com/", "Official Flipkart careers portal for engineering, analytics, and product roles."),
        job("p-8", "Internshala", "Web Development Internships", "Frontend Web", "Varies by Role", "1–6 Months", "Pan India / Remote", "Remote", "Rolling", ["B.Tech - 1st Year", "B.Tech - 2nd Year", "BCA / B.Sc (CS / IT)", "Other Undergraduate"], ["HTML & CSS", "JavaScript", "Git & GitHub"], "Internship Portal", "https://internshala.com/", "Live feed of verified startup and remote web development internships."),
        job("p-9", "Internshala", "Data Science & Analytics Internships", "Data Analyst", "Varies by Role", "1–6 Months", "Pan India / Remote", "Remote", "Rolling", ["B.Tech - 1st Year", "B.Tech - 2nd Year", "B.Tech - 3rd Year", "BCA / B.Sc (CS / IT)"], ["Python", "SQL", "Excel", "Statistics"], "Internship Portal", "https://internshala.com/", "Live openings for beginner data science, BI, and SQL analyst interns."),
        job("p-10", "Unstop", "UI/UX & Tech Hiring Internships", "UI / UX Design", "Varies by Role", "1–6 Months", "Pan India / Remote", "Hybrid", "Rolling", ["B.Tech - 1st Year", "B.Tech - 2nd Year", "B.Tech - 3rd Year", "Other Undergraduate"], ["Figma", "HTML & CSS", "Problem Solving"], "Internship Portal", "https://unstop.com/", "Student hiring challenges, design internships, and corporate internship drives.")
    ];

    function $(id) { return document.getElementById(id); }
    function esc(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
    function trustCls(t) { return t === "Verified Official" ? "trust-verified" : "trust-partner"; }

    function loadDB() {
        try {
            var raw = localStorage.getItem(DB_KEY);
            if (raw) {
                var parsed = JSON.parse(raw);
                if (parsed && parsed.accounts) return parsed;
            }
        } catch (e) { if (memDB) return memDB; }
        var empty = { currentEmail: null, accounts: {} };
        saveDB(empty);
        return empty;
    }

    function saveDB(data) {
        memDB = data;
        try { localStorage.setItem(DB_KEY, JSON.stringify(data)); } catch (e) {}
    }

    var db = loadDB();
    function currentAccount() {
        return db.currentEmail && db.accounts[db.currentEmail] ? db.accounts[db.currentEmail] : null;
    }
    function getAllJobs() {
        var acc = currentAccount();
        return acc && acc.customJobs ? acc.customJobs.concat(PORTALS) : PORTALS;
    }

    function readiness(acc) {
        if (!acc) return 0;
        var u = acc.user;
        var pts = (u.name && u.email && u.qualification ? 25 : 0) +
            Math.min(35, u.skills.length * 7) +
            (u.hasResume ? 20 : 0) +
            Math.min(20, (Number(u.projectsCount) || 0) * 10);
        return Math.min(100, pts);
    }

    function scoreJob(jobItem, u) {
        if (!u) return { total: 0, sk: 0, role: 0, loc: 0, qual: 0, have: [], miss: jobItem.skills.slice(), tier: "Target" };
        var have = [], miss = [];
        jobItem.skills.forEach(function (sk) { (u.skills.indexOf(sk) !== -1 ? have : miss).push(sk); });
        var skScore = jobItem.skills.length ? (have.length / jobItem.skills.length) * 100 : 100;
        var roleScore = jobItem.category === u.desiredRole ? 100 : ((u.desiredRole === "Frontend Web" && jobItem.category === "Software Engineering") || (u.desiredRole === "Software Engineering" && jobItem.category === "Frontend Web") ? 75 : 45);
        var modeOk = jobItem.mode === u.workMode || jobItem.mode === "Remote";
        var cityOk = !u.location || u.location.toLowerCase() === "anywhere" || jobItem.location.toLowerCase().indexOf(u.location.toLowerCase()) !== -1 || jobItem.location.indexOf("Pan India") !== -1;
        var locScore = modeOk && cityOk ? 100 : (modeOk || cityOk ? 72 : 45);
        var qualScore = jobItem.eligible.indexOf(u.qualification) !== -1 ? 100 : 60;
        var total = Math.round((0.50 * skScore + 0.20 * roleScore + 0.15 * locScore + 0.15 * qualScore) * 10) / 10;
        return { total: total, sk: Math.round(skScore), role: roleScore, loc: locScore, qual: qualScore, have: have, miss: miss, tier: total >= 75 ? "Reachable" : (total >= 55 ? "Target" : "Dream") };
    }

    function toast(msg) {
        var box = $("toast-container") || (function () { var d = document.createElement("div"); d.id = "toast-container"; d.className = "toast-container"; document.body.appendChild(d); return d; })();
        var el = document.createElement("div"); el.className = "toast"; el.textContent = msg; box.appendChild(el);
        setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 3000);
    }

    function syncNav() {
        var acc = currentAccount(), cntEl = $("nav-app-count"), navBtn = document.querySelector(".nav-btn");
        if (cntEl) { cntEl.classList.toggle("hidden", !acc); cntEl.textContent = acc ? String(acc.applications.length) : "0"; }
        if (navBtn) {
            if (acc) {
                navBtn.textContent = "Logout"; navBtn.href = "#";
                if (!navBtn.dataset.bound) {
                    navBtn.dataset.bound = "1";
                    navBtn.addEventListener("click", function (e) { e.preventDefault(); db.currentEmail = null; saveDB(db); window.location.href = "login.html"; });
                }
            } else { navBtn.textContent = "Login / Sign Up"; navBtn.href = "login.html"; }
        }
    }

    function requireLogin(pageName) {
        if (currentAccount()) return false;
        var mainEl = document.querySelector("main");
        if (mainEl) {
            mainEl.innerHTML = '<section class="section"><div class="container"><div class="form-card" style="max-width:520px;margin:20px auto;text-align:center;">' +
                '<span class="badge mb-2">Authentication Required</span><h2>Sign in to view ' + esc(pageName) + '</h2>' +
                '<p class="form-subtitle">Sign in or create your student account to access your saved applications, deadlines, and profile.</p>' +
                '<a href="login.html" class="btn btn-primary">Go to Login / Sign Up</a></div></div></section>';
        }
        return true;
    }

    function isSaved(id) {
        var acc = currentAccount();
        return Boolean(acc && acc.applications.some(function (a) { return a.id === id; }));
    }

    function toggleSave(id) {
        var acc = currentAccount();
        if (!acc) { toast("Please log in to save internships."); return setTimeout(function () { window.location.href = "login.html"; }, 600); }
        var item = getAllJobs().filter(function (x) { return x.id === id; })[0]; if (!item) return;
        if (isSaved(id)) {
            acc.applications = acc.applications.filter(function (a) { return a.id !== id; });
            saveDB(db); syncNav(); toast("Removed " + item.company + " from tracker.");
        } else {
            acc.applications.push({ id: item.id, company: item.company, role: item.role, url: item.applyUrl, deadline: item.deadline, status: "Saved", notes: "" });
            saveDB(db); syncNav(); toast("Saved " + item.role + " to My Applications.");
        }
    }

    function closeModal() { var m = $("ih-modal"); if (m && m.parentNode) m.parentNode.removeChild(m); }
    function openModal(title, body, footer, wide) {
        closeModal();
        var wrap = document.createElement("div"); wrap.id = "ih-modal"; wrap.className = "modal-backdrop";
        wrap.innerHTML = '<div class="modal-dialog ' + (wide ? "modal-wide" : "") + '"><div class="modal-header"><h3>' + esc(title) + '</h3><button type="button" class="modal-close" id="ih-m-close">&times;</button></div><div class="modal-body">' + body + '</div>' + (footer ? '<div class="modal-footer">' + footer + '</div>' : "") + '</div>';
        document.body.appendChild(wrap);
        $("ih-m-close").addEventListener("click", closeModal);
        wrap.addEventListener("click", function (e) { if (e.target === wrap) closeModal(); });
    }

    function openDetail(id, refresh) {
        var acc = currentAccount(), d = getAllJobs().filter(function (x) { return x.id === id; })[0]; if (!d) return;
        var ev = scoreJob(d, acc ? acc.user : null);
        var tags = acc
            ? ev.have.map(function (s) { return '<span class="skill-tag skill-have">&#10003; ' + esc(s) + '</span>'; }).concat(ev.miss.map(function (s) { return '<span class="skill-tag skill-miss">Missing: ' + esc(s) + '</span>'; })).join(" ")
            : d.skills.map(function (s) { return '<span class="skill-tag">' + esc(s) + '</span>'; }).join(" ");
        var matchInfo = acc
            ? '<h4>Weighted Match: ' + ev.total + '%</h4><p style="font-size:13px;color:var(--text-secondary);">Skill (50%): ' + ev.sk + '% &bull; Role (20%): ' + ev.role + '% &bull; Location (15%): ' + ev.loc + '% &bull; Qualification (15%): ' + ev.qual + '%</p>'
            : '<div class="helper-box">Sign in to calculate your exact match percentage and skill gap.</div>';
        var body = '<div class="badge-group mb-2">' + (acc ? '<span class="tier-badge tier-' + ev.tier.toLowerCase() + '">' + ev.tier + '</span>' : '') + '<span class="trust-badge ' + trustCls(d.trust) + '">' + esc(d.trust) + '</span></div>' +
            '<p class="mb-2">' + esc(d.description) + '</p>' +
            '<div class="card-meta mb-2"><div><strong>Compensation:</strong> ' + esc(d.stipend) + '</div><div><strong>Duration:</strong> ' + esc(d.duration) + '</div><div><strong>Location:</strong> ' + esc(d.location) + ' (' + esc(d.mode) + ')</div><div><strong>Cycle / Deadline:</strong> ' + esc(d.deadline) + '</div></div>' +
            matchInfo + '<h4 class="mt-2">Required Skills</h4><div class="skill-tags mt-1">' + tags + '</div>';
        var foot = '<button type="button" class="btn btn-secondary" id="m-save">' + (isSaved(d.id) ? "Saved" : "Save to Tracker") + '</button><button type="button" class="btn btn-primary" id="m-apply">Official Redirect &rarr;</button>';
        openModal(d.role + " — " + d.company, body, foot, false);
        $("m-save").addEventListener("click", function () { toggleSave(d.id); closeModal(); if (refresh) refresh(); });
        $("m-apply").addEventListener("click", function () {
            var homeUrl = d.applyUrl;
            try { homeUrl = new URL(d.applyUrl).origin + "/"; } catch (e) {}
            openModal("Redirect to " + d.company, '<p class="mb-2"><strong>' + esc(d.company) + ' Website:</strong> <a href="' + esc(homeUrl) + '" target="_blank" rel="noopener noreferrer" style="color:var(--primary);font-weight:700;">' + esc(homeUrl) + '</a></p>', '<button type="button" class="btn btn-secondary" id="m-mark">Mark Applied</button><a href="' + esc(homeUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Visit ' + esc(d.company) + ' &rarr;</a>', false);
            $("m-mark").addEventListener("click", function () {
                var userAcc = currentAccount();
                if (!userAcc) { toast("Please log in to track applications."); return setTimeout(function () { window.location.href = "login.html"; }, 600); }
                var ex = userAcc.applications.filter(function (a) { return a.id === d.id; })[0];
                if (ex) ex.status = "Applied"; else userAcc.applications.push({ id: d.id, company: d.company, role: d.role, url: homeUrl, deadline: d.deadline, status: "Applied", notes: "" });
                saveDB(db); syncNav(); toast("Marked as Applied."); closeModal(); if (refresh) refresh();
            });
        });
    }

    function initHome() {
        var box = $("home-live-preview"); if (!box) return;
        function renderPreview() {
            var acc = currentAccount();
            if (!acc) {
                box.innerHTML = '<div class="preview-topbar"><span>STUDENT PORTAL</span><span>Sign In Required</span></div><div class="preview-body"><strong>Personalized Match Dashboard</strong><p class="mt-1" style="font-size:13px;color:var(--text-secondary);">Create your student profile or sign in to view your Career Readiness Score, ranked matches across official portals, and application tracker.</p><div class="hero-buttons mt-2" style="margin-bottom:0;"><a href="login.html" class="btn btn-primary btn-sm">Login / Sign Up</a><a href="explore.html" class="btn btn-secondary btn-sm">Browse Listings</a></div></div>';
                return;
            }
            var r = readiness(acc), top = getAllJobs().map(function (d) { return { d: d, ev: scoreJob(d, acc.user) }; }).sort(function (a, b) { return b.ev.total - a.ev.total; }).slice(0, 3);
            box.innerHTML = '<div class="preview-topbar"><span>STUDENT OVERVIEW</span><span>Signed In</span></div><div class="preview-body"><strong>Welcome back, ' + esc(acc.user.name) + '</strong><div style="font-size:12px;color:var(--text-secondary);">' + esc(acc.user.qualification) + ' &bull; ' + esc(acc.user.desiredRole) + '</div>' +
                '<div class="preview-stats"><div class="mini-stat"><div class="mini-stat-label">Readiness Score</div><div class="mini-stat-value">' + r + '/100</div><div class="bar-track"><div class="bar-fill" style="width:' + r + '%"></div></div></div>' +
                '<div class="mini-stat"><div class="mini-stat-label">Tracked Roles</div><div class="mini-stat-value">' + acc.applications.length + '</div><div class="stat-sub" style="margin-top:4px;">In your pipeline</div></div></div>' +
                '<div class="preview-match-list">' + top.map(function (x) { return '<div class="preview-match-item"><div><strong>' + esc(x.d.role) + '</strong><br><small style="color:var(--text-muted);">' + esc(x.d.company) + '</small></div><div style="display:flex;gap:8px;align-items:center;"><span class="tier-badge tier-' + x.ev.tier.toLowerCase() + '">' + x.ev.total + '%</span><button type="button" class="btn btn-secondary btn-sm h-det" data-id="' + x.d.id + '">Details</button></div></div>'; }).join("") + '</div></div>';
            box.querySelectorAll(".h-det").forEach(function (b) { b.addEventListener("click", function () { openDetail(b.getAttribute("data-id"), renderPreview); }); });
        }
        renderPreview();
    }

    function initExplore() {
        var grid = $("internship-grid"); if (!grid) return;
        function render() {
            var acc = currentAccount(), r = readiness(acc), jobs = getAllJobs();
            var list = jobs.map(function (d) { return { d: d, ev: scoreJob(d, acc ? acc.user : null) }; });
            var reach = acc ? list.filter(function (x) { return x.ev.tier === "Reachable"; }).length : 0;

            if ($("add-job-btn")) $("add-job-btn").classList.toggle("hidden", !acc);
            $("explore-dashboard-strip").innerHTML = acc
                ? '<div class="stat-card"><div class="stat-label">Student</div><div class="stat-value" style="font-size:19px;">' + esc(acc.user.name) + '</div><div class="stat-sub">' + acc.user.skills.length + ' skills listed</div></div>' +
                  '<div class="stat-card"><div class="stat-label">Career Readiness</div><div class="stat-value">' + r + '/100</div><div class="bar-track"><div class="bar-fill" style="width:' + r + '%"></div></div></div>' +
                  '<div class="stat-card"><div class="stat-label">Reachable Matches</div><div class="stat-value">' + reach + '</div><div class="stat-sub">75%+ profile match</div></div>'
                : '<div class="stat-card" style="grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;"><div><div class="stat-label">Guest Browsing</div><div class="stat-sub">Sign in or create a student profile to calculate match scores, add custom internships, and track applications.</div></div><a href="login.html" class="btn btn-primary btn-sm">Login / Sign Up</a></div>';

            var q = $("filter-search").value.trim().toLowerCase(), role = $("filter-role").value, mode = $("filter-mode").value, tier = $("filter-tier").value, sort = $("filter-sort").value;
            list = list.filter(function (x) {
                if (q && (x.d.role + " " + x.d.company + " " + x.d.location + " " + x.d.skills.join(" ")).toLowerCase().indexOf(q) === -1) return false;
                if (role !== "All" && x.d.category !== role) return false;
                if (mode !== "All" && x.d.mode !== mode) return false;
                if (acc && tier !== "All" && x.ev.tier !== tier) return false;
                if ($("filter-verified").checked && x.d.trust !== "Verified Official") return false;
                return true;
            }).sort(function (a, b) {
                if (sort === "company") return a.d.company.localeCompare(b.d.company);
                if (sort === "deadline") {
                    var da = /^\d{4}-\d{2}-\d{2}$/.test(a.d.deadline) ? a.d.deadline : "9999-" + a.d.deadline;
                    var dbVal = /^\d{4}-\d{2}-\d{2}$/.test(b.d.deadline) ? b.d.deadline : "9999-" + b.d.deadline;
                    return da.localeCompare(dbVal);
                }
                return b.ev.total - a.ev.total;
            });

            $("explore-result-count").textContent = "Showing " + list.length + " of " + jobs.length + " opportunities";
            grid.innerHTML = list.length ? list.map(function (x) {
                var d = x.d, ev = x.ev, saved = isSaved(d.id), cmp = acc && acc.compareIds.indexOf(d.id) !== -1;
                var matchBox = acc
                    ? '<div class="mt-2"><div class="match-row"><span>Match Score</span><span>' + ev.total + '%</span></div><div class="bar-track"><div class="bar-fill" style="width:' + ev.total + '%"></div></div></div>'
                    : '<div class="mt-2"><div class="match-row"><span>Match Score</span><span style="color:var(--text-muted);">Login to calculate</span></div></div>';
                var tags = acc
                    ? ev.have.map(function (s) { return '<span class="skill-tag skill-have">&#10003; ' + esc(s) + '</span>'; }).concat(ev.miss.map(function (s) { return '<span class="skill-tag skill-miss">Missing: ' + esc(s) + '</span>'; })).join("")
                    : d.skills.map(function (s) { return '<span class="skill-tag">' + esc(s) + '</span>'; }).join("");
                return '<article class="internship-card"><div><div class="card-top-row"><div class="badge-group">' + (acc ? '<span class="tier-badge tier-' + ev.tier.toLowerCase() + '">' + ev.tier + '</span>' : '') + '<span class="trust-badge ' + trustCls(d.trust) + '">' + esc(d.trust) + '</span></div></div>' +
                    '<div class="company-name">' + esc(d.company) + '</div><h3 class="role-title">' + esc(d.role) + '</h3>' + matchBox +
                    '<div class="card-meta mt-2"><div><strong>Pay:</strong> ' + esc(d.stipend) + '</div><div><strong>Mode:</strong> ' + esc(d.mode) + '</div><div><strong>Location:</strong> ' + esc(d.location) + '</div><div><strong>Cycle:</strong> ' + esc(d.deadline) + '</div></div>' +
                    '<div class="skill-tags mt-2">' + tags + '</div></div>' +
                    '<div class="card-actions"><button type="button" class="btn btn-sm ' + (saved ? "btn-success" : "btn-secondary") + ' s-btn" data-id="' + d.id + '">' + (saved ? "Saved" : "Save") + '</button><button type="button" class="btn btn-sm ' + (cmp ? "btn-primary" : "btn-outline") + ' c-btn" data-id="' + d.id + '">' + (cmp ? "Comparing" : "Compare") + '</button><button type="button" class="btn btn-sm btn-primary d-btn" data-id="' + d.id + '">Details &amp; Apply</button></div></article>';
            }).join("") : '<div class="card" style="grid-column:1/-1;text-align:center;"><h3>No matches found</h3><p>Try broadening your filters.</p></div>';

            grid.querySelectorAll(".s-btn").forEach(function (b) { b.addEventListener("click", function () { toggleSave(b.getAttribute("data-id")); render(); }); });
            grid.querySelectorAll(".d-btn").forEach(function (b) { b.addEventListener("click", function () { openDetail(b.getAttribute("data-id"), render); }); });
            grid.querySelectorAll(".c-btn").forEach(function (b) {
                b.addEventListener("click", function () {
                    var uAcc = currentAccount();
                    if (!uAcc) { toast("Please log in to compare internships."); return setTimeout(function () { window.location.href = "login.html"; }, 600); }
                    var id = b.getAttribute("data-id"), idx = uAcc.compareIds.indexOf(id);
                    if (idx !== -1) uAcc.compareIds.splice(idx, 1);
                    else if (uAcc.compareIds.length >= 3) return toast("Compare up to 3 internships.");
                    else uAcc.compareIds.push(id);
                    saveDB(db); render();
                });
            });
            var cmpCount = acc ? acc.compareIds.length : 0;
            $("compare-bar").classList.toggle("hidden", cmpCount === 0);
            $("compare-count-text").textContent = cmpCount + " selected to compare";
        }

        if ($("add-job-btn")) {
            $("add-job-btn").addEventListener("click", function () {
                var formHtml = '<form id="custom-job-form"><div class="form-row"><div class="form-group"><label>Company</label><input type="text" id="cj-comp" required></div><div class="form-group"><label>Role Title</label><input type="text" id="cj-role" required></div></div>' +
                    '<div class="form-row"><div class="form-group"><label>Track</label><select id="cj-cat"><option>Software Engineering</option><option>Frontend Web</option><option>Data Analyst</option><option>UI / UX Design</option><option>Business / Product</option></select></div><div class="form-group"><label>Work Mode</label><select id="cj-mode"><option>Remote</option><option>Hybrid</option><option>On-site</option></select></div></div>' +
                    '<div class="form-row"><div class="form-group"><label>City / Location</label><input type="text" id="cj-loc" placeholder="e.g. Bengaluru"></div><div class="form-group"><label>Stipend</label><input type="text" id="cj-pay" placeholder="e.g. ₹15,000/mo"></div></div>' +
                    '<div class="form-row"><div class="form-group"><label>Deadline</label><input type="date" id="cj-date"></div><div class="form-group"><label>Official Link</label><input type="url" id="cj-url" placeholder="https://..." required></div></div>' +
                    '<div class="form-group"><label>Required Skills (comma separated)</label><input type="text" id="cj-skills" placeholder="HTML & CSS, JavaScript, SQL"></div>' +
                    '<button type="submit" class="btn btn-primary btn-full">Save Custom Internship</button></form>';
                openModal("Add Internship Listing", formHtml, null, false);
                $("custom-job-form").addEventListener("submit", function (e) {
                    e.preventDefault();
                    var acc = currentAccount(); if (!acc) return;
                    var skList = ($("cj-skills").value || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
                    acc.customJobs = acc.customJobs || [];
                    acc.customJobs.unshift(job("cj-" + Date.now(), $("cj-comp").value.trim(), $("cj-role").value.trim(), $("cj-cat").value, $("cj-pay").value.trim() || "Unspecified", "Custom", $("cj-loc").value.trim() || "Unspecified", $("cj-mode").value, $("cj-date").value || "Rolling", [acc.user.qualification], skList.length ? skList : ["Problem Solving"], "Student Added", $("cj-url").value.trim(), "Saved by you for match scoring and tracking."));
                    saveDB(db); closeModal(); toast("Custom internship added."); render();
                });
            });
        }

        ["filter-search", "filter-role", "filter-mode", "filter-tier", "filter-sort", "filter-verified"].forEach(function (id) { $(id).addEventListener("input", render); $(id).addEventListener("change", render); });
        $("clear-compare-btn").addEventListener("click", function () { var acc = currentAccount(); if (acc) { acc.compareIds = []; saveDB(db); render(); } });
        $("open-compare-modal").addEventListener("click", function () {
            var acc = currentAccount(); if (!acc || acc.compareIds.length < 2) return toast("Select at least 2 internships to compare.");
            var items = acc.compareIds.map(function (id) { var d = getAllJobs().filter(function (x) { return x.id === id; })[0]; return d ? { d: d, ev: scoreJob(d, acc.user) } : null; }).filter(Boolean);
            var row = function (lbl, fn) { return "<tr><td class='table-label'>" + lbl + "</td>" + items.map(function (x) { return "<td>" + fn(x) + "</td>"; }).join("") + "</tr>"; };
            openModal("Side-by-Side Comparison", '<div class="table-wrap"><table class="data-table"><thead><tr><th>Attribute</th>' + items.map(function (x) { return "<th>" + esc(x.d.role) + "<br><small>" + esc(x.d.company) + "</small></th>"; }).join("") + "</tr></thead><tbody>" +
                row("Match", function (x) { return "<strong>" + x.ev.total + "%</strong> (" + x.ev.tier + ")"; }) +
                row("Compensation", function (x) { return esc(x.d.stipend); }) +
                row("Location", function (x) { return esc(x.d.location) + " (" + esc(x.d.mode) + ")"; }) +
                row("Skills", function (x) { return esc(x.d.skills.join(", ")); }) +
                row("Cycle / Deadline", function (x) { return esc(x.d.deadline); }) + "</tbody></table></div>", null, true);
        });
        render();
    }

    function initApplications() {
        var tbody = $("applications-tbody"); if (!tbody || requireLogin("My Applications")) return;
        var filter = "All", statuses = ["Saved", "Applied", "Assessment", "Interview", "Offer", "Rejected"];

        function render() {
            var acc = currentAccount(); if (!acc) return;
            var cnt = function (st) { return acc.applications.filter(function (a) { return a.status === st; }).length; };
            $("apps-kpi-row").innerHTML = [["Total", acc.applications.length], ["Saved", cnt("Saved")], ["Applied", cnt("Applied")], ["Assessment / Interview", cnt("Assessment") + cnt("Interview")], ["Offers", cnt("Offer")]].map(function (p) { return '<div class="stat-card"><div class="stat-label">' + p[0] + '</div><div class="stat-value">' + p[1] + '</div></div>'; }).join("");
            var rows = acc.applications.filter(function (a) { return filter === "All" || a.status === filter; });
            tbody.innerHTML = rows.length ? rows.map(function (a) {
                var opts = statuses.map(function (st) { return '<option value="' + st + '" ' + (a.status === st ? "selected" : "") + '>' + st + '</option>'; }).join("");
                var linkHtml = a.url ? ' &bull; <a href="' + esc(a.url) + '" target="_blank" rel="noopener noreferrer" style="color:var(--primary);font-weight:600;">Open Link</a>' : "";
                return '<tr><td><strong>' + esc(a.role) + '</strong><br><small style="color:var(--text-muted);">' + esc(a.company) + linkHtml + '</small></td><td>' + esc(a.deadline || "Flexible") + '</td><td><span class="status-pill status-' + esc(a.status) + '">' + esc(a.status) + '</span></td><td><select class="status-select app-st" data-id="' + esc(a.id) + '">' + opts + '</select></td><td><input type="text" class="note-input app-nt" data-id="' + esc(a.id) + '" value="' + esc(a.notes || "") + '" placeholder="Add note..."></td><td><button type="button" class="btn btn-sm btn-danger app-rm" data-id="' + esc(a.id) + '">Remove</button></td></tr>';
            }).join("") : '<tr><td colspan="6" style="text-align:center;padding:24px;">No applications tracked yet. Save opportunities from <a href="explore.html" style="color:var(--primary);font-weight:700;">Explore</a> or add one below.</td></tr>';

            tbody.querySelectorAll(".app-st").forEach(function (s) { s.addEventListener("change", function () { acc.applications.forEach(function (a) { if (a.id === s.getAttribute("data-id")) a.status = s.value; }); saveDB(db); toast("Status updated."); render(); }); });
            tbody.querySelectorAll(".app-nt").forEach(function (i) { i.addEventListener("change", function () { acc.applications.forEach(function (a) { if (a.id === i.getAttribute("data-id")) a.notes = i.value; }); saveDB(db); toast("Note saved."); }); });
            tbody.querySelectorAll(".app-rm").forEach(function (b) { b.addEventListener("click", function () { acc.applications = acc.applications.filter(function (a) { return a.id !== b.getAttribute("data-id"); }); saveDB(db); syncNav(); render(); }); });

            var dated = acc.applications.filter(function (a) { return /^\d{4}-\d{2}-\d{2}$/.test(a.deadline || ""); }).sort(function (a, b) { return a.deadline.localeCompare(b.deadline); });
            $("deadlines-grid").innerHTML = dated.length ? dated.map(function (a) {
                return '<div class="deadline-card"><div><strong>' + esc(a.role) + '</strong> &bull; ' + esc(a.company) + '<br><small>Deadline: ' + esc(a.deadline) + '</small></div><span class="status-pill status-' + esc(a.status) + '">' + esc(a.status) + '</span></div>';
            }).join("") : '<div class="card"><p>No specific closing dates tracked yet. Add a deadline date on any application to monitor it here.</p></div>';
        }

        document.querySelectorAll("#status-filter-tabs .tab-btn").forEach(function (b) { b.addEventListener("click", function () { document.querySelectorAll("#status-filter-tabs .tab-btn").forEach(function (x) { x.classList.remove("active"); }); b.classList.add("active"); filter = b.getAttribute("data-status"); render(); }); });
        $("add-custom-app-form").addEventListener("submit", function (e) {
            e.preventDefault();
            var acc = currentAccount(); if (!acc) return;
            acc.applications.unshift({ id: "app-" + Date.now(), company: $("custom-company").value.trim(), role: $("custom-role").value.trim(), url: ($("custom-url").value || "").trim(), deadline: $("custom-deadline").value || "Flexible", status: $("custom-status").value, notes: "" });
            saveDB(db); syncNav(); this.reset(); toast("Application added."); render();
        });
        render();
    }

    function initProfile() {
        var form = $("profile-settings-form"); if (!form || requireLogin("Your Profile")) return;
        function render() {
            var acc = currentAccount(); if (!acc) return;
            var u = acc.user, r = readiness(acc);
            $("profile-avatar").textContent = (u.name || "ST").split(" ").map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase();
            $("profile-display-name").textContent = u.name || "Student Profile";
            $("profile-display-meta").textContent = u.qualification + " • " + u.desiredRole + " • " + u.workMode;
            $("profile-readiness-val").textContent = r + "/100"; $("profile-readiness-fill").style.width = r + "%";
            [["prof-name", u.name], ["prof-email", u.email], ["prof-qual", u.qualification], ["prof-role", u.desiredRole], ["prof-location", u.location], ["prof-mode", u.workMode], ["prof-stipend", u.minStipend], ["prof-projects", u.projectsCount], ["prof-bio", u.bio || ""]].forEach(function (p) { $(p[0]).value = p[1]; });
            $("prof-resume").checked = Boolean(u.hasResume);

            var all = SKILLS.concat(u.skills.filter(function (s) { return SKILLS.indexOf(s) === -1; }));
            $("profile-skills-chips").innerHTML = all.map(function (sk) { var sel = u.skills.indexOf(sk) !== -1; return '<button type="button" class="skill-chip-btn ' + (sel ? "selected" : "") + '" data-sk="' + esc(sk) + '">' + (sel ? "&#10003; " : "+ ") + esc(sk) + '</button>'; }).join("");
            $("profile-skills-chips").querySelectorAll(".skill-chip-btn").forEach(function (b) {
                b.addEventListener("click", function () {
                    var sk = b.getAttribute("data-sk"), idx = acc.user.skills.indexOf(sk);
                    if (idx === -1) acc.user.skills.push(sk); else acc.user.skills.splice(idx, 1);
                    saveDB(db); render();
                });
            });
        }

        form.addEventListener("submit", function (e) {
            e.preventDefault();
            var acc = currentAccount(); if (!acc) return;
            Object.assign(acc.user, { name: $("prof-name").value.trim() || acc.user.name, email: $("prof-email").value.trim(), qualification: $("prof-qual").value, desiredRole: $("prof-role").value, location: $("prof-location").value.trim(), workMode: $("prof-mode").value, minStipend: +$("prof-stipend").value || 0, projectsCount: +$("prof-projects").value || 0, hasResume: $("prof-resume").checked, bio: $("prof-bio").value.trim() });
            saveDB(db); render(); toast("Profile saved. Match scores updated.");
        });
        $("add-custom-skill-btn").addEventListener("click", function () {
            var acc = currentAccount(), v = $("custom-skill-input").value.trim();
            if (acc && v && acc.user.skills.indexOf(v) === -1) { acc.user.skills.push(v); saveDB(db); }
            $("custom-skill-input").value = ""; render();
        });
        $("resume-target-select").innerHTML = getAllJobs().map(function (i) { return '<option value="' + i.id + '">' + esc(i.role) + ' (' + esc(i.company) + ')</option>'; }).join("");
        $("check-resume-btn").addEventListener("click", function () {
            var txt = $("resume-paste-text").value.toLowerCase(), item = getAllJobs().filter(function (i) { return i.id === $("resume-target-select").value; })[0];
            if (!item) return;
            var hit = [], miss = [];
            item.skills.forEach(function (sk) { (sk.toLowerCase().replace(/[&/]/g, " ").split(/\s+/).some(function (w) { return w && txt.indexOf(w) !== -1; }) ? hit : miss).push(sk); });
            var res = $("resume-check-result"); res.classList.remove("hidden");
            res.innerHTML = '<strong>Keyword Coverage: ' + Math.round((hit.length / item.skills.length) * 100) + '%</strong><div class="skill-tags mt-1">' + hit.map(function (s) { return '<span class="skill-tag skill-have">&#10003; ' + esc(s) + '</span>'; }).join("") + miss.map(function (s) { return '<span class="skill-tag skill-miss">Missing: ' + esc(s) + '</span>'; }).join("") + '</div>';
        });
        render();
    }

    function initLogin() {
        if ($("login-form")) $("login-form").addEventListener("submit", function (e) {
            e.preventDefault();
            var email = $("login-email").value.trim().toLowerCase(), pass = $("login-password").value;
            var acc = db.accounts[email];
            if (!acc || acc.password !== pass) return toast("Invalid email or password. Create an account if you are new.");
            db.currentEmail = email; saveDB(db); toast("Signed in."); setTimeout(function () { window.location.href = "explore.html"; }, 450);
        });
        if ($("signup-form")) $("signup-form").addEventListener("submit", function (e) {
            e.preventDefault();
            var email = $("signup-email").value.trim().toLowerCase(), pass = $("signup-password").value;
            if (db.accounts[email]) return toast("An account with this email already exists. Please sign in.");
            var skills = [], mode = $("signup-form").querySelector('input[name="work_mode"]:checked');
            $("signup-form").querySelectorAll('input[name="skills"]:checked').forEach(function (c) { skills.push(c.value); });
            db.accounts[email] = { password: pass, compareIds: [], applications: [], customJobs: [], user: { name: $("full-name").value.trim(), email: email, qualification: $("qualification").value, desiredRole: $("desired-role").value, location: $("location").value.trim() || "Anywhere", workMode: mode ? mode.value : "Remote", minStipend: +$("stipend").value || 0, projectsCount: 0, hasResume: false, bio: $("career-goal").value.trim(), skills: skills.length ? skills : ["HTML & CSS"] } };
            db.currentEmail = email; saveDB(db); syncNav(); toast("Account created."); setTimeout(function () { window.location.href = "explore.html"; }, 500);
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        var theme = "light"; try { theme = localStorage.getItem(THEME_KEY) || "light"; } catch (e) {}
        document.documentElement.setAttribute("data-theme", theme);
        if ($("theme-toggle")) {
            $("theme-toggle").textContent = theme === "dark" ? "Light" : "Dark";
            $("theme-toggle").addEventListener("click", function () {
                var nxt = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
                document.documentElement.setAttribute("data-theme", nxt); $("theme-toggle").textContent = nxt === "dark" ? "Light" : "Dark";
                try { localStorage.setItem(THEME_KEY, nxt); } catch (e) {}
            });
        }
        if ($("menu-toggle") && $("nav-links")) $("menu-toggle").addEventListener("click", function () { $("nav-links").classList.toggle("open"); });
        syncNav(); initHome(); initExplore(); initApplications(); initProfile(); initLogin();
    });
})();
