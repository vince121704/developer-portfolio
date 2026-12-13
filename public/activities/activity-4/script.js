// ==========================================================
// Give & Take - Asia Pacific College Student Tutoring Website
// script.js - Single Page Application JS (merged backend simulation)
// ==========================================================

// APC Schools list
var schools = [
    "School of Engineering",
    "School of Architecture",
    "School of Computing and Information Technologies",
    "School of Management",
    "Senior High School",
    "School of Multimedia Arts"
];

// Hardcoded Default Tutors
var hardcodedTutors = [
    {
        id: 1,
        name: "Ana Reyes",
        school: "School of Engineering",
        subjects: ["Mathematics", "Physics", "Engineering Drawing"],
        rate: 150,
        rating: 4.8,
        reviewCount: 24,
        bio: "Hi! I am a 3rd year Civil Engineering student. I have been tutoring since high school and love helping others understand difficult Math and Physics concepts.",
        availability: "Weekdays after 5PM, Weekends anytime",
        picColor: "#c8d8e8"
    },
    {
        id: 2,
        name: "Marco Santos",
        school: "School of Computing and Information Technologies",
        subjects: ["Programming", "Data Structures", "Web Development"],
        rate: 200,
        rating: 4.9,
        reviewCount: 31,
        bio: "CS student here! I specialize in Python, Java, and web development.",
        availability: "Monday to Friday 6PM-9PM, Saturday mornings",
        picColor: "#c8e8c8"
    },
    {
        id: 3,
        name: "Bianca Lim",
        school: "School of Management",
        subjects: ["Accounting", "Business Math", "Economics"],
        rate: 180,
        rating: 4.7,
        reviewCount: 18,
        bio: "Accountancy student willing to tutor business and management subjects.",
        availability: "Weekends only, 10AM to 5PM",
        picColor: "#e8c8d8"
    }
];

// Default sample users
var defaultUsers = [
    {
        firstName: "Juan",
        lastName: "dela Cruz",
        email: "juan@example.com",
        password: "password123",
        role: "Student", // Student, Tutor, or Both
        school: "School of Engineering",
        subjectsOffered: [],
        rate: 0,
        bio: "",
        availability: ""
    },
    {
        firstName: "Marco",
        lastName: "Santos",
        email: "marco@example.com",
        password: "password123",
        role: "Tutor",
        school: "School of Computing and Information Technologies",
        subjectsOffered: ["Programming", "Data Structures", "Web Development"],
        rate: 200,
        bio: "CS student here! I specialize in Python, Java, and web development.",
        availability: "Monday to Friday 6PM-9PM, Saturday mornings"
    }
];

// Default messages
var defaultMessages = [
    {
        id: 1,
        fromUser: "Marco Santos",
        toUser: "You",
        subject: "Re: Programming Tutoring",
        messages: [
            { sender: "Marco Santos", text: "Hi! Yes I am available this Saturday at 10AM. Does that work for you?", time: "Mon 10:15 AM" },
            { sender: "You", text: "Hi Marco! Can we schedule a session this weekend?", time: "Mon 9:00 AM" }
        ],
        unread: true
    }
];

// Default sessions
var defaultSessions = [
    {
        id: 1,
        tutor: "Ana Reyes",
        student: "Juan dela Cruz",
        subject: "Calculus",
        date: "2026-07-28",
        time: "16:00",
        mode: "Online (Video Call)",
        status: "Completed",
        notes: "Introductory session"
    },
    {
        id: 2,
        tutor: "Marco Santos",
        student: "Juan dela Cruz",
        subject: "Programming",
        date: "2026-08-02",
        time: "10:00",
        mode: "Online (Video Call)",
        status: "Upcoming",
        notes: "Help on Python variables"
    }
];

// In-memory application state variables
var registeredUsers = [];
var currentUser = null;
var sessionsData = [];
var messagesData = [];
var tutorsData = [];
var selectedTutorId = null;
var selectedMessageId = null;

const demoEmail = "demo@giveandtake.example";
const demoName = "Alex Rivera";

function seedPresentationDemo() {
    if (localStorage.getItem("gnt_presentation_seed_v1")) return;

    if (!registeredUsers.some(user => user.email === demoEmail)) {
        registeredUsers.push({
            firstName: "Alex",
            lastName: "Rivera",
            email: demoEmail,
            password: "DemoAPC123",
            role: "Both",
            school: schools[2],
            subjectsOffered: ["Web Development", "Programming"],
            rate: 150,
            bio: "I help APC students practice HTML, CSS, and introductory programming.",
            availability: "Weekdays after 4 PM"
        });
        saveUsers();
    }

    const sampleDate = offset => {
        const date = new Date();
        date.setDate(date.getDate() + offset);
        return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
    };
    const demoSessions = [
        { id: -101, tutor: demoName, student: "Jamie Cruz", subject: "Web Development", date: sampleDate(2), time: "16:00", status: "Pending" },
        { id: -102, tutor: demoName, student: "Sam Mendoza", subject: "Programming", date: sampleDate(3), time: "17:00", status: "Pending" },
        { id: -103, tutor: demoName, student: "Casey Lim", subject: "Programming", date: sampleDate(1), time: "16:30", status: "Upcoming" },
        { id: -104, tutor: "Ana Reyes", student: demoName, subject: "Mathematics", date: sampleDate(4), time: "15:00", status: "Upcoming" }
    ];
    for (const session of demoSessions) {
        if (!sessionsData.some(existing => existing.id === session.id)) {
            sessionsData.push({ ...session, mode: "Online (Video Call)", notes: "" });
        }
    }
    saveSessions();

    if (!messagesData.some(thread => thread.id === -101)) {
        messagesData.push({
            id: -101,
            ownerEmail: demoEmail,
            fromUser: "Jamie Cruz",
            toUser: "You",
            subject: "Web Development session",
            messages: [{ sender: "Jamie Cruz", text: "Hi Alex! I sent a request for help with Bootstrap layouts. Can we practice responsive columns?", time: "Today" }],
            unread: true
        });
        saveMessages();
    }
    localStorage.setItem("gnt_presentation_seed_v1", "1");
}

function sessionBadgeClass(status) {
    return {
        Pending: "text-bg-warning",
        Upcoming: "text-bg-primary",
        Completed: "text-bg-success",
        Declined: "text-bg-secondary"
    }[status] || "text-bg-secondary";
}

// Initialize data from localStorage or load defaults
function loadData() {
    var storedUsers = localStorage.getItem("gnt_users");
    if (storedUsers) {
        registeredUsers = JSON.parse(storedUsers);
    } else {
        registeredUsers = JSON.parse(JSON.stringify(defaultUsers));
        localStorage.setItem("gnt_users", JSON.stringify(registeredUsers));
    }

    var storedEmail = localStorage.getItem("gnt_current_user_email");
    if (storedEmail) {
        for (var i = 0; i < registeredUsers.length; i++) {
            if (registeredUsers[i].email === storedEmail) {
                currentUser = registeredUsers[i];
                break;
            }
        }
    }

    var storedSessions = localStorage.getItem("gnt_sessions");
    if (storedSessions) {
        sessionsData = JSON.parse(storedSessions);
    } else {
        sessionsData = JSON.parse(JSON.stringify(defaultSessions));
        localStorage.setItem("gnt_sessions", JSON.stringify(sessionsData));
    }

    var storedMessages = localStorage.getItem("gnt_messages");
    if (storedMessages) {
        messagesData = JSON.parse(storedMessages);
    } else {
        messagesData = JSON.parse(JSON.stringify(defaultMessages));
        localStorage.setItem("gnt_messages", JSON.stringify(messagesData));
    }

    seedPresentationDemo();

    // Build tutors list: combine hardcoded defaults + users who registered as Tutor or Both
    tutorsData = JSON.parse(JSON.stringify(hardcodedTutors));
    var tutorIdCounter = 100;
    for (var u = 0; u < registeredUsers.length; u++) {
        var user = registeredUsers[u];
        if (user.role === "Tutor" || user.role === "Both") {
            tutorsData.push({
                id: tutorIdCounter++,
                name: user.firstName + " " + user.lastName,
                school: user.school,
                subjects: user.subjectsOffered,
                rate: user.rate,
                rating: 5.0,
                reviewCount: 1,
                bio: user.bio || "No biography provided yet.",
                availability: user.availability || "Flexible",
                picColor: "#d0d8e0"
            });
        }
    }
}

function saveUsers() { localStorage.setItem("gnt_users", JSON.stringify(registeredUsers)); }
function saveSessions() { localStorage.setItem("gnt_sessions", JSON.stringify(sessionsData)); }
function saveMessages() { localStorage.setItem("gnt_messages", JSON.stringify(messagesData)); }
function saveCurrentUser() {
    if (currentUser) {
        localStorage.setItem("gnt_current_user_email", currentUser.email);
    } else {
        localStorage.removeItem("gnt_current_user_email");
    }
}

// Helper Star generator
function getStars(rating) {
    var full = Math.floor(rating);
    var half = (rating % 1) >= 0.5;
    var empty = 5 - full - (half ? 1 : 0);
    var s = "";
    for (var i = 0; i < full; i++) s += "★";
    if (half) s += "½";
    for (var j = 0; j < empty; j++) s += "☆";
    return s + " (" + rating + ")";
}

// Profile picture placeholder block
function getProfilePicHTML(name, color, size) {
    size = size || 70;
    var initials = name.split(" ").map(function(w) { return w[0]; }).join("").substring(0, 2).toUpperCase();
    return '<div style="width:' + size + 'px;height:' + size + 'px;background-color:' + color +
           ';border:2px solid #EAEAEA;display:flex;align-items:center;justify-content:center;' +
           'font-size:' + Math.floor(size / 3) + 'px;font-weight:bold;color:#0B3A6E;flex-shrink:0;">' +
           initials + '</div>';
}

function showMessage(elementId, message, type) {
    var el = document.getElementById(elementId);
    if (!el) return;
    el.textContent = message;
    el.className = (type === "success") ? "alert alert-success msg-success" : "alert alert-danger msg-error";
    el.setAttribute("role", "status");
    el.style.display = "block";
}

function clearMessage(elementId) {
    var el = document.getElementById(elementId);
    if (el) { el.textContent = ""; el.style.display = "none"; }
}

// SPA Page Navigation
function showPage(pageId, params = {}) {
    const file = pageId === "home" ? "index" : pageId;
    const query = new URLSearchParams(params).toString();
    window.location.href = file + ".html" + (query ? "?" + query : "");
}

function initializePage() {
    const page = document.body.dataset.page;
    if (!page) return;

    const protectedPages = ["messages", "become-tutor", "student-profile", "tutor-dashboard", "settings", "book-session"];
    if (protectedPages.includes(page) && !currentUser) {
        window.location.replace("login.html");
        return;
    }

    const activeLink = document.getElementById("nav-" + page);
    if (activeLink) {
        activeLink.classList.add("active");
        activeLink.setAttribute("aria-current", "page");
    }

    const params = new URLSearchParams(window.location.search);
    const initializers = {
        home: initHomePage,
        "find-tutors": searchTutors,
        "find-students": searchStudents,
        "tutor-profile": () => renderTutorDetails(Number(params.get("tutor")), renderTutorProfile),
        "book-session": () => renderTutorDetails(Number(params.get("tutor")), renderBookingForm),
        "student-profile": loadStudentDashboard,
        "tutor-dashboard": loadTutorDashboard,
        messages: () => {
            loadMessagesPage();
            const id = Number(params.get("thread"));
            if (messagesData.some(thread => thread.id === id)) openThread(id);
        },
        settings: loadSettingsPage
    };
    initializers[page]?.();
}

function renderTutorDetails(id, render) {
    const tutor = tutorsData.find(entry => entry.id === id);
    if (!tutor) {
        window.location.replace("find-tutors.html");
        return;
    }
    selectedTutorId = tutor.id;
    render(tutor);
}

function updateNavBar() {
    var loggedInLinks = document.querySelectorAll(".nav-logged-in");
    var loggedOutLinks = document.querySelectorAll(".nav-logged-out");
    var studentOnlyLinks = document.querySelectorAll(".nav-student-only");
    var tutorOnlyLinks = document.querySelectorAll(".nav-tutor-only");
    var noticeBar = document.getElementById("notice-bar");

    if (currentUser) {
        for (var i = 0; i < loggedInLinks.length; i++) loggedInLinks[i].style.display = "block";
        for (var j = 0; j < loggedOutLinks.length; j++) loggedOutLinks[j].style.display = "none";

        // Filter links dynamically by role (Student, Tutor, or Both)
        var role = currentUser.role;
        if (role === "Student") {
            for (var a = 0; a < studentOnlyLinks.length; a++) studentOnlyLinks[a].style.display = "block";
            for (var b = 0; b < tutorOnlyLinks.length; b++) tutorOnlyLinks[b].style.display = "none";
        } else if (role === "Tutor") {
            for (var c = 0; c < studentOnlyLinks.length; c++) studentOnlyLinks[c].style.display = "none";
            for (var d = 0; d < tutorOnlyLinks.length; d++) tutorOnlyLinks[d].style.display = "block";
        } else if (role === "Both") {
            // If they are both, show both dashboards!
            for (var e = 0; e < studentOnlyLinks.length; e++) studentOnlyLinks[e].style.display = "block";
            for (var f = 0; f < tutorOnlyLinks.length; f++) tutorOnlyLinks[f].style.display = "block";
        }

        if (noticeBar) {
            noticeBar.innerHTML = "Logged in as <strong>" +
                currentUser.firstName + " " + currentUser.lastName +
                "</strong> &nbsp;|&nbsp; Role: <strong>" + role + "</strong> &nbsp;|&nbsp; Department: " + currentUser.school;
        }
    } else {
        for (var k = 0; k < loggedInLinks.length; k++) loggedInLinks[k].style.display = "none";
        for (var l = 0; l < loggedOutLinks.length; l++) loggedOutLinks[l].style.display = "block";
        for (var m = 0; m < studentOnlyLinks.length; m++) studentOnlyLinks[m].style.display = "none";
        for (var n = 0; n < tutorOnlyLinks.length; n++) tutorOnlyLinks[n].style.display = "none";

        if (noticeBar) {
            noticeBar.innerHTML = "Welcome to Give &amp; Take! Please log in or sign up to begin.";
        }
    }
}

// Authentication Logic
function handleLogin() {
    var email = document.getElementById("login-email").value.trim();
    var password = document.getElementById("login-password").value;
    clearMessage("login-msg");

    if (!email || !password) {
        showMessage("login-msg", "Please fill in all fields.", "error");
        return;
    }

    var found = null;
    for (var i = 0; i < registeredUsers.length; i++) {
        if (registeredUsers[i].email === email && registeredUsers[i].password === password) {
            found = registeredUsers[i];
            break;
        }
    }

    if (found) {
        currentUser = found;
        saveCurrentUser();
        updateNavBar();
        showMessage("login-msg", "Successfully logged in! Redirecting...", "success");
        setTimeout(function() {
            document.getElementById("login-form").reset();
            // Go to home page
            showPage('home');
        }, 1200);
    } else {
        showMessage("login-msg", "Incorrect email or password.", "error");
    }
}

function handleLogout() {
    currentUser = null;
    saveCurrentUser();
    window.location.href = "login.html";
}

function handleSignup() {
    var firstName = document.getElementById("signup-firstname").value.trim();
    var lastName = document.getElementById("signup-lastname").value.trim();
    var email = document.getElementById("signup-email").value.trim();
    var password = document.getElementById("signup-password").value;
    var password2 = document.getElementById("signup-password2").value;
    var role = document.getElementById("signup-role").value;
    var school = document.getElementById("signup-school").value;

    clearMessage("signup-msg");

    if (!firstName || !lastName || !email || !password || !password2 || !role || !school) {
        showMessage("signup-msg", "Please fill in all fields.", "error"); return;
    }
    if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
        showMessage("signup-msg", "Please enter a valid email address.", "error"); return;
    }
    if (password !== password2) {
        showMessage("signup-msg", "Passwords do not match.", "error"); return;
    }
    if (password.length < 6) {
        showMessage("signup-msg", "Password must be at least 6 characters.", "error"); return;
    }

    for (var i = 0; i < registeredUsers.length; i++) {
        if (registeredUsers[i].email === email) {
            showMessage("signup-msg", "This email is already registered.", "error"); return;
        }
    }

    var newUser = {
        firstName: firstName, lastName: lastName,
        email: email, password: password,
        role: role, school: school,
        subjectsOffered: [], rate: 0, bio: "", availability: ""
    };
    registeredUsers.push(newUser);
    saveUsers();

    // Log in automatically
    currentUser = newUser;
    saveCurrentUser();
    updateNavBar();

    showMessage("signup-msg", "Account created successfully!", "success");
    setTimeout(function() {
        document.getElementById("signup-form").reset();
        showPage('home');
    }, 1500);
}

// HOME PAGE
function initHomePage() {
    loadData();
    var counts = {};
    for (var i = 0; i < schools.length; i++) counts[schools[i]] = 0;
    for (var j = 0; j < tutorsData.length; j++) {
        var s = tutorsData[j].school;
        if (counts[s] !== undefined) counts[s]++;
    }

    var html = '<table class="table table-striped align-middle"><tr><th>APC School / Department</th><th>Available Tutors</th></tr>';
    for (var key in counts) {
        html += "<tr><td>" + key + "</td><td>" + counts[key] + "</td></tr>";
    }
    html += "</table>";

    var el = document.getElementById("home-stats-table");
    if (el) el.innerHTML = html;
}

// FIND TUTORS
function searchTutors() {
    var schoolFilter = document.getElementById("filter-school") ? document.getElementById("filter-school").value : "";
    var subjectFilter = document.getElementById("filter-subject") ? document.getElementById("filter-subject").value.trim().toLowerCase() : "";

    var results = tutorsData.filter(function(t) {
        var schoolMatch = !schoolFilter || t.school === schoolFilter;
        var subjectMatch = !subjectFilter || t.subjects.some(function(sub) {
            return sub.toLowerCase().indexOf(subjectFilter) !== -1;
        });
        return schoolMatch && subjectMatch;
    });

    renderTutorCards(results);
}

function renderTutorCards(tutors) {
    var container = document.getElementById("tutors-results");
    if (!container) return;

    if (tutors.length === 0) {
        container.innerHTML = '<p class="alert alert-light border">No tutors match these filters. Try another subject or select All Schools.</p>';
        return;
    }

    var html = '<p class="tutor-results-count">' + tutors.length + (tutors.length === 1 ? " tutor found" : " tutors found") + '</p>';
    for (var i = 0; i < tutors.length; i++) {
        var t = tutors[i];
        var picHTML = getProfilePicHTML(t.name, t.picColor || "#ccc", 70);
        var stars = '<span class="stars">' + getStars(t.rating) + '</span>';

        html += '<article class="card tutor-card">';
        html += picHTML;
        html += '<div class="tutor-card-info">';
        html += '<strong>' + t.name + '</strong><br>';
        html += '<p><em>' + t.school + '</em></p>';
        html += '<p>Subjects: ' + t.subjects.join(", ") + '</p>';
        html += '<p>Rate: P' + t.rate + '/hr &nbsp;|&nbsp; Rating: ' + stars + ' (' + t.reviewCount + ' reviews)</p>';
        html += '</div>';
        html += '<div class="tutor-card-actions">';
        html += '<a href="tutor-profile.html?tutor=' + t.id + '" class="btn btn-outline-primary">View Profile</a>';
        html += '<a href="book-session.html?tutor=' + t.id + '" class="btn btn-primary">Book Session</a>';
        html += '</div>';
        html += '</article>';
    }
    container.innerHTML = html;
}

// PROFILE NAVIGATION
function renderTutorProfile(tutor) {
    var picHTML = getProfilePicHTML(tutor.name, tutor.picColor || "#ccc", 90);
    var starsHTML = '<span class="stars">' + getStars(tutor.rating) + '</span>';

    var html = '<div class="two-col">';
    html += '<div class="col-left">' + picHTML + '</div>';
    html += '<div class="col-right">';
    html += '<h3>' + tutor.name + '</h3>';
    html += '<p><strong>School:</strong> ' + tutor.school + '</p>';
    html += '<p><strong>Subjects:</strong> ' + tutor.subjects.join(", ") + '</p>';
    html += '<p><strong>Rate:</strong> P' + tutor.rate + ' per hour</p>';
    html += '<p><strong>Rating:</strong> ' + starsHTML + ' based on ' + tutor.reviewCount + ' reviews</p>';
    html += '<p><strong>Availability:</strong> ' + tutor.availability + '</p>';
    html += '</div></div>';
    html += '<hr class="divider"><h3>About ' + tutor.name + '</h3><p>' + tutor.bio + '</p>';

    html += '<div class="mt-10">';
    html += '<a href="book-session.html?tutor=' + tutor.id + '" class="btn">Book Session</a>';
    html += ' &nbsp; ';
    html += '<a href="#" onclick="showPage(\'messages\'); return false;" class="btn btn-secondary">Send Message</a>';
    html += '</div>';

    document.getElementById("tutor-profile-content").innerHTML = html;
}

// BOOKING
function renderBookingForm(tutor) {
    document.getElementById("booking-tutor-info").innerHTML = '<div class="box">' +
        '<p><strong>Booking with:</strong> ' + tutor.name + '</p>' +
        '<p><strong>School:</strong> ' + tutor.school + '</p>' +
        '<p><strong>Rate:</strong> P' + tutor.rate + '/hour</p>' +
        '</div>';

    var select = document.getElementById("booking-subject");
    select.innerHTML = '<option value="">-- Choose Subject --</option>';
    for (var s = 0; s < tutor.subjects.length; s++) {
        var opt = document.createElement("option");
        opt.value = tutor.subjects[s];
        opt.textContent = tutor.subjects[s];
        select.appendChild(opt);
    }

    clearMessage("booking-msg");
}

function handleBookSession() {
    var subject = document.getElementById("booking-subject").value;
    var date = document.getElementById("booking-date").value;
    var time = document.getElementById("booking-time").value;
    var mode = document.getElementById("booking-mode").value;
    var notes = document.getElementById("booking-notes").value.trim();

    clearMessage("booking-msg");
    if (!subject || !date || !time || !mode) {
        showMessage("booking-msg", "All fields are required.", "error"); return;
    }

    var selectedTutor = null;
    for (var i = 0; i < tutorsData.length; i++) {
        if (tutorsData[i].id === selectedTutorId) { selectedTutor = tutorsData[i]; break; }
    }
    if (!selectedTutor) return;

    var newSession = {
        id: sessionsData.length + 1,
        tutor: selectedTutor.name,
        student: currentUser.firstName + " " + currentUser.lastName,
        subject: subject,
        date: date,
        time: time,
        mode: mode,
        status: "Upcoming",
        notes: notes
    };
    sessionsData.push(newSession);
    saveSessions();

    showMessage("booking-msg", "Session request submitted successfully!", "success");
    setTimeout(function() {
        document.getElementById("booking-form").reset();
        showPage('student-profile');
    }, 1500);
}

// BECOME A TUTOR
function handleBecomeTutor() {
    var subjects = document.getElementById("tutor-subjects").value.trim();
    var rate = parseInt(document.getElementById("tutor-rate").value, 10);
    var bio = document.getElementById("tutor-bio").value.trim();
    var avail = document.getElementById("tutor-availability").value.trim();

    clearMessage("become-tutor-msg");
    if (!subjects || !rate || !bio || !avail) {
        showMessage("become-tutor-msg", "All fields are required.", "error"); return;
    }

    currentUser.role = "Both"; // They are now both Student and Tutor!
    currentUser.subjectsOffered = subjects.split(",").map(function(s) { return s.trim(); });
    currentUser.rate = rate;
    currentUser.bio = bio;
    currentUser.availability = avail;

    for (var i = 0; i < registeredUsers.length; i++) {
        if (registeredUsers[i].email === currentUser.email) {
            registeredUsers[i] = currentUser;
            break;
        }
    }
    saveUsers();
    loadData(); // Reload tutors combined list
    updateNavBar();

    showMessage("become-tutor-msg", "Congratulations! You are now a Tutor and Student.", "success");
    setTimeout(function() {
        document.getElementById("become-tutor-form").reset();
        showPage('tutor-dashboard');
    }, 1500);
}

// SEPARATED STUDENT DASHBOARD
function loadStudentDashboard() {
    var container = document.getElementById("student-dashboard-info");
    if (!container) return;

    var picHTML = getProfilePicHTML(currentUser.firstName + " " + currentUser.lastName, "#c8d8e8", 80);
    var html = '<div class="two-col"><div class="col-left">' + picHTML + '</div>';
    html += '<div class="col-right">';
    html += '<h3>' + currentUser.firstName + ' ' + currentUser.lastName + ' (Student)</h3>';
    html += '<p><strong>Email:</strong> ' + currentUser.email + '</p>';
    html += '<p><strong>Department:</strong> ' + currentUser.school + '</p>';
    html += '</div></div>';

    // Show sessions where they are the student
    var studentName = currentUser.firstName + " " + currentUser.lastName;
    var filteredSessions = sessionsData.filter(function(s) {
        return s.student.toLowerCase() === studentName.toLowerCase();
    });

    html += '<hr class="divider"><h3>My Booked Tutors &amp; Sessions</h3>';
    if (filteredSessions.length === 0) {
        html += '<p>You have not booked any tutors yet. <a href="#" onclick="showPage(\'find-tutors\'); return false;">Browse Tutors</a></p>';
    } else {
        html += '<table class="table table-striped align-middle"><tr><th>Tutor</th><th>Subject</th><th>Date</th><th>Time</th><th>Mode</th><th>Status</th></tr>';
        for (var i = 0; i < filteredSessions.length; i++) {
            var s = filteredSessions[i];
            html += '<tr><td>' + s.tutor + '</td><td>' + s.subject + '</td><td>' + s.date + '</td><td>' + s.time + '</td><td>' + s.mode + '</td><td><span class="badge ' + sessionBadgeClass(s.status) + '">' + s.status + '</span></td></tr>';
        }
        html += '</table>';
    }

    container.innerHTML = html;
}

// SEPARATED TUTOR DASHBOARD
function loadTutorDashboard() {
    var container = document.getElementById("tutor-dashboard-info");
    if (!container) return;

    var picHTML = getProfilePicHTML(currentUser.firstName + " " + currentUser.lastName, "#e8c8d8", 80);
    var html = '<div class="two-col"><div class="col-left">' + picHTML + '</div>';
    html += '<div class="col-right">';
    html += '<h3>' + currentUser.firstName + ' ' + currentUser.lastName + ' (Tutor Profile)</h3>';
    html += '<p><strong>Department:</strong> ' + currentUser.school + '</p>';
    html += '<p><strong>Tutoring Rate:</strong> P' + currentUser.rate + '/hour</p>';
    html += '<p><strong>Subjects Offered:</strong> ' + (currentUser.subjectsOffered.join(", ") || "None") + '</p>';
    html += '<p><strong>Availability:</strong> ' + (currentUser.availability || "None specified") + '</p>';
    html += '</div></div>';

    // Show sessions where they are the tutor
    var tutorName = currentUser.firstName + " " + currentUser.lastName;
    var filteredSessions = sessionsData.filter(function(s) {
        return s.tutor.toLowerCase() === tutorName.toLowerCase();
    });

    const pendingCount = filteredSessions.filter(session => session.status === "Pending").length;
    html += '<hr class="divider"><h3>My Student Appointments</h3>';
    html += '<div id="request-feedback" role="status" hidden></div>';
    if (pendingCount) {
        html += '<div class="alert alert-info">Incoming requests <span class="badge text-bg-warning">' + pendingCount + ' pending</span></div>';
    }
    if (filteredSessions.length === 0) {
        html += '<p>No appointments booked with you yet.</p>';
    } else {
        html += '<table class="table table-striped align-middle"><tr><th>Student Name</th><th>Subject</th><th>Date</th><th>Time</th><th>Mode</th><th>Status</th><th>Action</th></tr>';
        for (var i = 0; i < filteredSessions.length; i++) {
            var s = filteredSessions[i];
            let actionBtn = '<span class="text-secondary">—</span>';
            if (s.status === "Pending") {
                actionBtn = '<div class="d-flex flex-wrap gap-2">' +
                    '<button type="button" class="btn btn-primary btn-sm" onclick="respondToRequest(' + s.id + ', true)">Accept</button>' +
                    '<button type="button" class="btn btn-outline-primary btn-sm" onclick="respondToRequest(' + s.id + ', false)">Decline</button></div>';
            } else if (s.status === "Upcoming") {
                actionBtn = '<button type="button" class="btn btn-primary btn-sm" onclick="markSessionDone(' + s.id + ')">Mark Done</button>';
            }
            html += '<tr><td>' + s.student + '</td><td>' + s.subject + '</td><td>' + s.date + '</td><td>' + s.time + '</td><td>' + s.mode + '</td><td><span class="badge ' + sessionBadgeClass(s.status) + '">' + s.status + '</span></td><td>' + actionBtn + '</td></tr>';
        }
        html += '</table>';
    }

    container.innerHTML = html;
}

function respondToRequest(sessionId, accept) {
    if (!currentUser) return;
    const name = currentUser.firstName + " " + currentUser.lastName;
    const session = sessionsData.find(item => item.id === sessionId &&
        item.status === "Pending" && item.tutor.toLowerCase() === name.toLowerCase());
    if (!session) return;

    session.status = accept ? "Upcoming" : "Declined";
    saveSessions();
    loadTutorDashboard();
    const feedback = document.getElementById("request-feedback");
    feedback.className = "alert " + (accept ? "alert-success" : "alert-secondary");
    feedback.textContent = accept ? "Request accepted. The session is now upcoming." : "Request declined.";
    feedback.hidden = false;
}

function markSessionDone(sessionId) {
    for (var i = 0; i < sessionsData.length; i++) {
        if (sessionsData[i].id === sessionId) {
            sessionsData[i].status = "Completed";
            break;
        }
    }
    saveSessions();
    loadTutorDashboard();
}

// MESSAGES inbox
function loadMessagesPage() {
    var listEl = document.getElementById("messages-list");
    if (!listEl) return;

    if (messagesData.length === 0) {
        listEl.innerHTML = "<li>No chats found.</li>"; return;
    }

    var html = "";
    for (var i = 0; i < messagesData.length; i++) {
        var m = messagesData[i];
        if (m.ownerEmail && m.ownerEmail !== currentUser?.email) continue;
        var unreadCls = m.unread ? " unread" : "";
        var lastText = m.messages[0].text.substring(0, 50) + "...";
        html += '<li class="' + unreadCls + '" onclick="openThread(' + m.id + ')">';
        html += '<strong>' + m.fromUser + '</strong><br><span style="font-size:12px;color:#555;">' + lastText + '</span>';
        html += '</li>';
    }
    listEl.innerHTML = html || "<li>No chats found.</li>";
}

function openThread(id) {
    var thread = null;
    for (var i = 0; i < messagesData.length; i++) {
        if (messagesData[i].id === id) { thread = messagesData[i]; break; }
    }
    if (!thread || (thread.ownerEmail && thread.ownerEmail !== currentUser?.email)) return;

    selectedMessageId = id;
    thread.unread = false;
    saveMessages();
    loadMessagesPage();

    document.getElementById("chat-thread-title").textContent = "Chat with " + thread.fromUser;

    var html = "";
    for (var j = thread.messages.length - 1; j >= 0; j--) {
        var msg = thread.messages[j];
        var isMine = msg.sender === "You";
        html += '<div class="chat-msg' + (isMine ? " mine" : "") + '">';
        html += '<strong>' + msg.sender + ': </strong>' + msg.text + ' <span style="font-size:10px; color:#aaa;">(' + msg.time + ')</span>';
        html += '</div>';
    }

    var win = document.getElementById("chat-window");
    win.innerHTML = html;
    win.scrollTop = win.scrollHeight;
    document.getElementById("chat-reply-area").style.display = "block";
}

function sendChatReply() {
    if (!selectedMessageId) return;
    var replyBox = document.getElementById("chat-reply-text");
    var text = replyBox.value.trim();
    if (!text) return;

    for (var i = 0; i < messagesData.length; i++) {
        if (messagesData[i].id === selectedMessageId) {
            var time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            messagesData[i].messages.unshift({ sender: "You", text: text, time: time });
            break;
        }
    }
    saveMessages();
    replyBox.value = "";
    openThread(selectedMessageId);
}

// SETTINGS
function loadSettingsPage() {
    document.getElementById("settings-firstname").value = currentUser.firstName;
    document.getElementById("settings-lastname").value = currentUser.lastName;
    document.getElementById("settings-email").value = currentUser.email;

    var schoolSel = document.getElementById("settings-school");
    schoolSel.innerHTML = "";
    for (var i = 0; i < schools.length; i++) {
        var opt = document.createElement("option");
        opt.value = schools[i];
        opt.textContent = schools[i];
        if (schools[i] === currentUser.school) opt.selected = true;
        schoolSel.appendChild(opt);
    }
    clearMessage("settings-msg");
}

function handleSaveSettings() {
    var fn = document.getElementById("settings-firstname").value.trim();
    var ln = document.getElementById("settings-lastname").value.trim();
    var school = document.getElementById("settings-school").value;
    var oldPass = document.getElementById("settings-old-password").value;
    var newPass = document.getElementById("settings-new-password").value;

    clearMessage("settings-msg");
    if (!fn || !ln || !school) {
        showMessage("settings-msg", "All fields except password are required.", "error"); return;
    }

    if (oldPass || newPass) {
        if (!oldPass || !newPass) {
            showMessage("settings-msg", "Fill out both old and new password fields.", "error"); return;
        }
        if (oldPass !== currentUser.password) {
            showMessage("settings-msg", "Incorrect old password.", "error"); return;
        }
        if (newPass.length < 6) {
            showMessage("settings-msg", "New password must be at least 6 characters.", "error"); return;
        }
        currentUser.password = newPass;
    }

    currentUser.firstName = fn;
    currentUser.lastName = ln;
    currentUser.school = school;

    for (var i = 0; i < registeredUsers.length; i++) {
        if (registeredUsers[i].email === currentUser.email) {
            registeredUsers[i] = currentUser;
            break;
        }
    }
    saveUsers();
    loadData();
    updateNavBar();

    showMessage("settings-msg", "Settings saved successfully!", "success");
    document.getElementById("settings-old-password").value = "";
    document.getElementById("settings-new-password").value = "";
}

// Window load init
window.onload = function() {
    loadData();

    // Populate signup schools dropdown
    var signupSchool = document.getElementById("signup-school");
    if (signupSchool) {
        signupSchool.innerHTML = '<option value="">-- Select School --</option>';
        for (var i = 0; i < schools.length; i++) {
            var opt = document.createElement("option");
            opt.value = schools[i];
            opt.textContent = schools[i];
            signupSchool.appendChild(opt);
        }
    }

    // Populate find tutors schools dropdown
    var filterSchool = document.getElementById("filter-school");
    if (filterSchool) {
        filterSchool.innerHTML = '<option value="">All Schools</option>';
        for (var j = 0; j < schools.length; j++) {
            var opt2 = document.createElement("option");
            opt2.value = schools[j];
            opt2.textContent = schools[j];
            filterSchool.appendChild(opt2);
        }
    }

    // Populate find students schools dropdown
    var filterStudentSchool = document.getElementById("filter-student-school");
    if (filterStudentSchool) {
        filterStudentSchool.innerHTML = '<option value="">All Schools</option>';
        for (var k = 0; k < schools.length; k++) {
            var opt3 = document.createElement("option");
            opt3.value = schools[k];
            opt3.textContent = schools[k];
            filterStudentSchool.appendChild(opt3);
        }
    }

    updateNavBar();
    initializePage();
};

// FIND STUDENTS logic
function searchStudents() {
    var schoolFilter = document.getElementById("filter-student-school") ? document.getElementById("filter-student-school").value : "";

    // Filter registered users where role is Student or Both
    var results = registeredUsers.filter(function(user) {
        var isStudent = user.role === "Student" || user.role === "Both";
        var schoolMatch = !schoolFilter || user.school === schoolFilter;
        return isStudent && schoolMatch;
    });

    renderStudentCards(results);
}

function renderStudentCards(students) {
    var container = document.getElementById("students-results");
    if (!container) return;

    if (students.length === 0) {
        container.innerHTML = "<p>No students found matching criteria.</p>";
        return;
    }

    var html = "<p>Showing " + students.length + " student(s) who need help:</p>";
    for (var i = 0; i < students.length; i++) {
        var s = students[i];
        var picHTML = getProfilePicHTML(s.firstName + " " + s.lastName, "#c8d8e8", 70);

        html += '<div class="tutor-card">';
        html += picHTML;
        html += '<div class="tutor-card-info">';
        html += '<strong>' + s.firstName + ' ' + s.lastName + '</strong><br>';
        html += '<p><em>' + s.school + '</em></p>';
        html += '<p>Status: Student looking for study partners or tutoring help</p>';
        html += '</div>';
        html += '<div class="tutor-card-actions">';
        html += '<a href="#" onclick="contactStudent(\'' + s.firstName + ' ' + s.lastName + '\'); return false;" class="btn">Message Student</a>';
        html += '</div>';
        html += '</div>';
    }
    container.innerHTML = html;
}

function contactStudent(studentName) {
    if (!currentUser) {
        alert("Please log in first to send messages.");
        showPage('login');
        return;
    }

    // Check if we already have a message thread with this student
    var existingThread = null;
    for (var i = 0; i < messagesData.length; i++) {
        const thread = messagesData[i];
        if ((!thread.ownerEmail || thread.ownerEmail === currentUser.email) &&
            (thread.fromUser === studentName || thread.toUser === studentName)) {
            existingThread = messagesData[i];
            break;
        }
    }

    if (existingThread) {
        showPage('messages', { thread: existingThread.id });
    } else {
        // Create a new message thread
        var newThreadId = messagesData.length + 1;
        var newThread = {
            id: newThreadId,
            fromUser: studentName,
            toUser: "You",
            subject: "Tutoring Connection",
            messages: [
                { sender: studentName, text: "Hi! I saw that you're a tutor. I'd love some help!", time: "Just Now" }
            ],
            unread: false
        };
        messagesData.push(newThread);
        saveMessages();
        showPage('messages', { thread: newThreadId });
    }
}
