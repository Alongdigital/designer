
// =====================================
// ALONG DIGITAL
// CYBERSECURITY WEBSITE
// MAIN JAVASCRIPT
// =====================================


// 1. WHATSAPP CONFIGURATION

const WHATSAPP_NUMBER = "91XXXXXXXXXX";


// 2. MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});


// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});


// 3. WHATSAPP BUTTON

const whatsappLink = document.getElementById("whatsappLink");

whatsappLink.addEventListener("click", function (event) {

    event.preventDefault();

    const message = encodeURIComponent(
        "Hello Along Digital, I want to enquire about your cybersecurity services."
    );

    const url =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        message;

    if (!/^91\d{10}$/.test(WHATSAPP_NUMBER)) {

        alert("Please configure your WhatsApp number in script.js first.");

        return;

    }

    window.open(url, "_blank");

});


// 4. CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const service =
        document.getElementById("service").value;

    const message =
        document.getElementById("message").value.trim();


    if (!name || !email || !service || !message) {

        alert("Please fill in all fields.");

        return;

    }


    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Please enter a valid email address.");

        return;

    }


    const whatsappMessage =

        "New Enquiry - Along Digital\n\n" +

        "Name: " + name + "\n" +

        "Email: " + email + "\n" +

        "Service: " + service + "\n" +

        "Message: " + message;


    if (!/^91\d{10}$/.test(WHATSAPP_NUMBER)) {

        alert(
            "Contact form is ready. Configure your WhatsApp number to send enquiries."
        );

        return;

    }


    const whatsappURL =

        "https://wa.me/" +

        WHATSAPP_NUMBER +

        "?text=" +

        encodeURIComponent(whatsappMessage);


    window.open(whatsappURL, "_blank");

});


// 5. CURRENT YEAR

const copyright =
    document.querySelector(".copyright");

if (copyright) {

    copyright.textContent =
        "© " + new Date().getFullYear() +
        " ALONG DIGITAL. ALL RIGHTS RESERVED.";

}


// =====================================
// END OF SCRIPT
// =====================================
