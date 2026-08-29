// =========================
// Smart Transport System
// Frontend JavaScript
// =========================

document.addEventListener("DOMContentLoaded", () => {
    console.log("Smart Transport System frontend loaded.");
});


// =========================
// API Configuration
// =========================

const API_BASE_URL = "http://127.0.0.1:8000";


// =========================
// General API Request
// =========================

async function apiRequest(endpoint, options = {}) {

    try {

        const response = await fetch(
            `${API_BASE_URL}${endpoint}`,
            options
        );

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        return await response.json();

    } catch (error) {

        console.error("API Request Failed:", error);

        throw error;
    }
}




// =========================
// Day 2 




// =========================
// Transport Form
// =========================

function openTransportForm() {
    const form = document.getElementById("transport-form");

    if (form) {
        form.classList.remove("hidden");

        form.scrollIntoView({
            behavior: "smooth"
        });
    }
}


function closeTransportForm() {
    const form = document.getElementById("transport-form");

    if (form) {
        form.classList.add("hidden");
    }
}


// =========================
// Add Transport Form Submit
// =========================

const transportForm = document.getElementById("add-transport-form");

if (transportForm) {

    transportForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("transport-name").value;
        const type = document.getElementById("transport-type").value;
        const company = document.getElementById("transport-company").value;

        console.log("Transport Information:");
        console.log("Name:", name);
        console.log("Type:", type);
        console.log("Company:", company);

        alert("Transport information saved successfully!");

        transportForm.reset();

        closeTransportForm();
    });
}
// =========================
// View Transport
// =========================

function viewTransport(id) {

    const name = document.getElementById(`transport-name-${id}`).textContent;
    const type = document.getElementById(`transport-type-${id}`).textContent;
    const company = document.getElementById(`transport-company-${id}`).textContent;

    alert(
        `Transport Details\n\n` +
        `Name: ${name}\n` +
        `Type: ${type}\n` +
        `Company: ${company}`
    );
}


// =========================
// Edit Transport
// =========================

function editTransport(id) {

    const name = document.getElementById(`transport-name-${id}`).textContent;
    const type = document.getElementById(`transport-type-${id}`).textContent;
    const company = document.getElementById(`transport-company-${id}`).textContent;

    document.getElementById("transport-name").value = name;
    document.getElementById("transport-type").value = type;
    document.getElementById("transport-company").value = company;

    openTransportForm();

    document.querySelector("#transport-form h2").textContent =
        "Edit Transport";
}


// =========================
// Delete Transport
// =========================

function deleteTransport(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this transport?"
    );

    if (!confirmed) {
        return;
    }

    const transport = document.getElementById(`transport-${id}`);

    if (transport) {
        transport.remove();
    }

    alert("Transport deleted successfully!");
}
// =========================
// Stops Form
// =========================

function openStopForm() {
    const form = document.getElementById("stop-form");

    if (form) {
        form.classList.remove("hidden");

        form.scrollIntoView({
            behavior: "smooth"
        });
    }
}


function closeStopForm() {
    const form = document.getElementById("stop-form");

    if (form) {
        form.classList.add("hidden");
    }
}


// =========================
// Add Stop Form Submit
// =========================

const stopForm = document.getElementById("add-stop-form");

if (stopForm) {

    stopForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("stop-name").value;
        const location = document.getElementById("stop-location").value;

        console.log("Stop Information:");
        console.log("Name:", name);
        console.log("Location:", location);

        alert("Stop information saved successfully!");

        stopForm.reset();

        closeStopForm();
    });
}


// =========================
// View Stop
// =========================

function viewStop(id) {

    const name =
        document.getElementById(`stop-name-${id}`).textContent;

    const location =
        document.getElementById(`stop-location-${id}`).textContent;

    alert(
        `Stop Details\n\n` +
        `Name: ${name}\n` +
        `Location: ${location}`
    );
}


// =========================
// Edit Stop
// =========================

function editStop(id) {

    const name =
        document.getElementById(`stop-name-${id}`).textContent;

    const location =
        document.getElementById(`stop-location-${id}`).textContent;

    document.getElementById("stop-name").value = name;
    document.getElementById("stop-location").value = location;

    openStopForm();

    document.querySelector("#stop-form h2").textContent =
        "Edit Stop";
}


// =========================
// Delete Stop
// =========================

function deleteStop(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this stop?"
    );

    if (!confirmed) {
        return;
    }

    const stop = document.getElementById(`stop-${id}`);

    if (stop) {
        stop.remove();
    }

    alert("Stop deleted successfully!");
}
// =========================
// Routes Form
// =========================

function openRouteForm() {
    const form = document.getElementById("route-form");

    if (form) {
        form.classList.remove("hidden");

        form.scrollIntoView({
            behavior: "smooth"
        });
    }
}


function closeRouteForm() {
    const form = document.getElementById("route-form");

    if (form) {
        form.classList.add("hidden");
    }
}


// =========================
// Add Route Form Submit
// =========================

const routeForm = document.getElementById("add-route-form");

if (routeForm) {

    routeForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("route-name").value;

        const origin =
            document.getElementById("route-origin").value;

        const destination =
            document.getElementById("route-destination").value;

        const transport =
            document.getElementById("route-transport").value;

        console.log("Route Information:");
        console.log("Name:", name);
        console.log("Origin:", origin);
        console.log("Destination:", destination);
        console.log("Transport:", transport);

        alert("Route information saved successfully!");

        routeForm.reset();

        closeRouteForm();
    });
}


// =========================
// View Route
// =========================

function viewRoute(id) {

    const name =
        document.getElementById(`route-name-${id}`).textContent;

    const origin =
        document.getElementById(`route-origin-${id}`).textContent;

    const destination =
        document.getElementById(`route-destination-${id}`).textContent;

    const transport =
        document.getElementById(`route-transport-${id}`).textContent;

    alert(
        `Route Details\n\n` +
        `Route: ${name}\n` +
        `From: ${origin}\n` +
        `To: ${destination}\n` +
        `Transport: ${transport}`
    );
}


// =========================
// Edit Route
// =========================

function editRoute(id) {

    const name =
        document.getElementById(`route-name-${id}`).textContent;

    const origin =
        document.getElementById(`route-origin-${id}`).textContent;

    const destination =
        document.getElementById(`route-destination-${id}`).textContent;

    const transport =
        document.getElementById(`route-transport-${id}`).textContent;

    document.getElementById("route-name").value = name;
    document.getElementById("route-origin").value = origin;
    document.getElementById("route-destination").value = destination;
    document.getElementById("route-transport").value = transport;

    openRouteForm();

    document.querySelector("#route-form h2").textContent =
        "Edit Route";
}


// =========================
// Delete Route
// =========================

function deleteRoute(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this route?"
    );

    if (!confirmed) {
        return;
    }

    const route =
        document.getElementById(`route-${id}`);

    if (route) {
        route.remove();
    }

    alert("Route deleted successfully!");
}
// =========================
// DAY 3 START
// Passenger + Profile + Student Verification + Fare
// =========================


// =========================
// Passenger Registration
// =========================

const passengerForm = document.getElementById(
    "passenger-registration-form"
);

if (passengerForm) {

    passengerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("passenger-name").value;

        const email =
            document.getElementById("passenger-email").value;

        const phone =
            document.getElementById("passenger-phone").value;

        console.log("Passenger Information:");
        console.log("Name:", name);
        console.log("Email:", email);
        console.log("Phone:", phone);

        alert("Passenger registered successfully!");

        passengerForm.reset();
    });
}


// =========================
// Profile
// =========================

const profileForm = document.getElementById("profile-form");

if (profileForm) {

    profileForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("profile-name").value;

        const email =
            document.getElementById("profile-email").value;

        const phone =
            document.getElementById("profile-phone").value;

        console.log("Profile Updated:");
        console.log("Name:", name);
        console.log("Email:", email);
        console.log("Phone:", phone);

        alert("Profile updated successfully!");
    });
}


// =========================
// Student Verification
// =========================

const studentVerificationForm =
    document.getElementById("student-verification-form");

if (studentVerificationForm) {

    studentVerificationForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            const name =
                document.getElementById("student-name").value;

            const studentId =
                document.getElementById("student-id").value;

            const institution =
                document.getElementById("institution").value;

            console.log("Student Verification:");
            console.log("Name:", name);
            console.log("Student ID:", studentId);
            console.log("Institution:", institution);

            alert(
                "Student verification request submitted successfully!"
            );

            studentVerificationForm.reset();
        }
    );
}


// =========================
// Fare Search
// =========================

const fareSearchForm =
    document.getElementById("fare-search-form");

if (fareSearchForm) {

    fareSearchForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const origin =
            document.getElementById("fare-origin").value;

        const destination =
            document.getElementById("fare-destination").value;

        const transport =
            document.getElementById("fare-transport").value;

        const studentFare =
            document.getElementById("student-fare").value;

        console.log("Fare Search:");
        console.log("Origin:", origin);
        console.log("Destination:", destination);
        console.log("Transport:", transport);
        console.log("Student Fare:", studentFare);

        const result =
            document.getElementById("fare-result");

        if (result) {

            result.classList.remove("hidden");

            result.innerHTML = `
                <h2>Fare Result</h2>

                <p>
                    <strong>From:</strong> ${origin}
                </p>

                <p>
                    <strong>To:</strong> ${destination}
                </p>

                <p>
                    <strong>Transport:</strong> ${transport}
                </p>

                <p>
                    <strong>Student Fare:</strong> ${studentFare}
                </p>

                <p>
                    Fare information found successfully.
                </p>
            `;
        }

    });
}


// =========================
// DAY 3 END
// =========================

// =========================
// DAY 4 — FARE TRACKER
// =========================

const fareTrackerForm =
    document.getElementById("fare-tracker-form");

if (fareTrackerForm) {

    fareTrackerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const origin =
            document.getElementById("tracker-origin").value;

        const destination =
            document.getElementById("tracker-destination").value;

        const transport =
            document.getElementById("tracker-transport").value;

        const actualFare =
            document.getElementById("actual-fare").value;

        console.log("Fare Report:");
        console.log("Origin:", origin);
        console.log("Destination:", destination);
        console.log("Transport:", transport);
        console.log("Actual Fare:", actualFare);

        alert(
            "Fare reported successfully!\n\n" +
            "From: " + origin + "\n" +
            "To: " + destination + "\n" +
            "Transport: " + transport + "\n" +
            "Actual Fare: Tk " + actualFare
        );

        fareTrackerForm.reset();
    });
}
// =========================
// View Fare Information
// =========================

function viewFareInformation() {

    alert(
        "Fare Information\n\n" +
        "Route: Mirpur → Motijheel\n" +
        "Transport: Bus\n" +
        "Fare Range: Tk 20 - Tk 40\n" +
        "Average Fare: Tk 30"
    );
}
// =========================
// DAY 4 — FORUM
// =========================


// =========================
// Post Question
// =========================

const forumQuestionForm =
    document.getElementById("forum-question-form");

if (forumQuestionForm) {

    forumQuestionForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const question =
            document.getElementById("question-title").value;

        const details =
            document.getElementById("question-details").value;

        console.log("Forum Question:");
        console.log("Question:", question);
        console.log("Details:", details);

        alert(
            "Question posted successfully!\n\n" +
            "Question: " + question
        );

        forumQuestionForm.reset();
    });
}


// =========================
// View Replies
// =========================

function viewReplies() {

    alert(
        "Replies\n\n" +
        "Reply 1: You can use the available bus services.\n\n" +
        "Reply 2: Check the route information for the latest details."
    );
}

// =========================
// DAY 5 — FEEDBACK
// =========================

const feedbackForm =
    document.getElementById("feedback-form");

if (feedbackForm) {

    feedbackForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const transport =
            document.getElementById("feedback-transport").value;

        const rating =
            document.getElementById("feedback-rating").value;

        const comment =
            document.getElementById("feedback-comment").value;

        console.log("Feedback Information:");
        console.log("Transport:", transport);
        console.log("Rating:", rating);
        console.log("Comment:", comment);

        alert(
            "Feedback submitted successfully!\n\n" +
            "Transport: " + transport + "\n" +
            "Rating: " + rating + "/5\n" +
            "Comment: " + comment
        );

        feedbackForm.reset();
    });
}

// =========================
// DAY 5 — COMPLAINT
// =========================

const complaintForm =
    document.getElementById("complaint-form");

if (complaintForm) {

    complaintForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const transport =
            document.getElementById("complaint-transport").value;

        const category =
            document.getElementById("complaint-category").value;

        const description =
            document.getElementById("complaint-description").value;

        console.log("Complaint Information:");
        console.log("Transport:", transport);
        console.log("Category:", category);
        console.log("Description:", description);

        alert(
            "Complaint submitted successfully!\n\n" +
            "Transport: " + transport + "\n" +
            "Category: " + category + "\n" +
            "Complaint: " + description + "\n" +
            "Status: Pending"
        );

        complaintForm.reset();
    });
}
// =========================
// DAY 6 — LOGIN
// =========================

const loginForm =
    document.getElementById("login-form");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email =
            document.getElementById("login-email").value;

        const password =
            document.getElementById("login-password").value;

        console.log("Login Information:");
        console.log("Email:", email);

        if (email && password) {

            alert("Login form submitted successfully!");

        }

    });
}
// =========================
// DAY 6 — REGISTRATION
// =========================

const registerForm =
    document.getElementById("register-form");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("register-name").value;

        const email =
            document.getElementById("register-email").value;

        const password =
            document.getElementById("register-password").value;

        console.log("Registration Information:");
        console.log("Name:", name);
        console.log("Email:", email);

        if (name && email && password) {

            alert("Registration form submitted successfully!");

            registerForm.reset();
        }

    });
}
// =========================
// DAY 6 — LOGOUT
// =========================

function logoutUser() {

    localStorage.removeItem("access_token");

    alert("Logged out successfully!");

    window.location.href = "login.html";
}
// =========================
// DAY 6 — LOGIN STATE
// =========================

function checkLoginState() {

    const token = localStorage.getItem("access_token");

    const loginButton =
        document.querySelector(".login-btn");

    if (!loginButton) {
        return;
    }

    if (token) {

        loginButton.textContent = "Logout";
        loginButton.onclick = logoutUser;

    } else {

        loginButton.textContent = "Login";
        loginButton.onclick = function() {
            window.location.href = "login.html";
        };

    }
}


// Check login state when page loads
document.addEventListener("DOMContentLoaded", () => {
    checkLoginState();
});


// =========================
// DAY 6 — PROTECTED PAGES
// =========================

function requireLogin() {

    const token =
        localStorage.getItem("access_token");

    if (!token) {

        alert("Please login first.");

        window.location.href = "login.html";
    }
}