
// =============================================
// ALONG DIGITAL - ADMIN DASHBOARD
// File: js/panel.js
// Purpose: Dashboard functionality
// =============================================


// ---------------------------------------------
// 1. DEMO SESSION SECURITY CHECK
// ---------------------------------------------

// Check whether the demo login session exists.
// If the user is not logged in, redirect to login page.

const isLoggedIn =
    sessionStorage.getItem("demo_admin_logged_in");

if (isLoggedIn !== "true") {
    window.location.replace("login.html");
}


// ---------------------------------------------
// 2. ADMIN INFORMATION
// ---------------------------------------------

// Demo admin details.
// Later, these details will come from the backend.

const adminName =
    sessionStorage.getItem("demo_admin_name") || "Administrator";


// Display admin name in different dashboard locations.

const welcomeAdminName =
    document.getElementById("welcomeAdminName");

const sidebarAdminName =
    document.getElementById("sidebarAdminName");

const topbarAdminName =
    document.getElementById("topbarAdminName");

if (welcomeAdminName) {
    welcomeAdminName.textContent = adminName;
}

if (sidebarAdminName) {
    sidebarAdminName.textContent = adminName;
}

if (topbarAdminName) {
    topbarAdminName.textContent = adminName;
}


// ---------------------------------------------
// 3. CURRENT DATE
// ---------------------------------------------

// Automatically display today's date.

const currentDateElement =
    document.getElementById("currentDate");

if (currentDateElement) {

    const today = new Date();

    const formattedDate = today.toLocaleDateString(
        "en-IN",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );

    currentDateElement.textContent = formattedDate;
}


// ---------------------------------------------
// 4. MOBILE SIDEBAR TOGGLE
// ---------------------------------------------

const sidebar =
    document.getElementById("sidebar");

const menuToggle =
    document.getElementById("menuToggle");

if (menuToggle && sidebar) {

    menuToggle.addEventListener("click", function () {

        sidebar.classList.toggle("open");

    });

}


// Close sidebar when clicking outside on mobile.

document.addEventListener("click", function (event) {

    if (!sidebar || !menuToggle) return;

    const clickedInsideSidebar =
        sidebar.contains(event.target);

    const clickedMenuButton =
        menuToggle.contains(event.target);

    if (
        window.innerWidth <= 768 &&
        !clickedInsideSidebar &&
        !clickedMenuButton
    ) {
        sidebar.classList.remove("open");
    }

});


// ---------------------------------------------
// 5. SIDEBAR NAVIGATION ACTIVE STATE
// ---------------------------------------------

const navLinks =
    document.querySelectorAll(".nav-link");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        // Remove active class from all links.
        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        // Add active class to clicked link.
        this.classList.add("active");

        // Close sidebar after navigation on mobile.
        if (window.innerWidth <= 768 && sidebar) {
            sidebar.classList.remove("open");
        }

    });

});


// ---------------------------------------------
// 6. LOGOUT SYSTEM
// ---------------------------------------------

const logoutBtn =
    document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function () {

        const confirmLogout = confirm(
            "Are you sure you want to logout?"
        );

        if (confirmLogout) {

            // Remove demo login session.
            sessionStorage.removeItem(
                "demo_admin_logged_in"
            );

            // Remove demo admin name.
            sessionStorage.removeItem(
                "demo_admin_name"
            );

            // Redirect to login page.
            window.location.replace("login.html");

        }

    });

}


// ---------------------------------------------
// 7. NOTIFICATION BUTTON
// ---------------------------------------------

const notificationBtn =
    document.getElementById("notificationBtn");

if (notificationBtn) {

    notificationBtn.addEventListener("click", function () {

        alert("No new notifications.");

    });

}


// ---------------------------------------------
// 8. MODULE PLACEHOLDER
// ---------------------------------------------

// Modules are currently placeholders.
// Their individual functionality will be added later.

const moduleCards =
    document.querySelectorAll(".module-card");

moduleCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const moduleName =
            card.querySelector("h3")?.textContent ||
            "Module";

        alert(
            moduleName + " functionality will be added soon."
        );

    });

});


// ---------------------------------------------
// 9. CONSOLE MESSAGE
// ---------------------------------------------

console.log(
    "Along Digital Admin Dashboard Initialized."
);


// =============================================
// END OF DASHBOARD JAVASCRIPT
// =============================================
