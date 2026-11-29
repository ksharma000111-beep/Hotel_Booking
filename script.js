// ================= MOBILE NAVIGATION - KULDEEP =================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("open");
        const isOpen = navLinks.classList.contains("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.querySelectorAll(".nav-links a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    document.addEventListener("click", function (event) {
        if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
}


// ================= CONTACT FORM - GAUTAM =================

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim().toLowerCase();
        const message = document.getElementById("contactMessageInput").value.trim();
        const status = document.getElementById("contactStatus");

        if (!name || !email || !message) {
            status.textContent = "Please fill in all fields.";
            return;
        }

        const contactData = {
            name: name,
            email: email,
            message: message,
            date: new Date().toISOString()
        };

        try {
            const messages = JSON.parse(localStorage.getItem("stayease_messages") || "[]");
            messages.push(contactData);
            localStorage.setItem("stayease_messages", JSON.stringify(messages));

            status.textContent = "Thank you! Your message has been saved successfully.";
            contactForm.reset();
        } catch (error) {
            status.textContent = "Unable to save your message. Please try again.";
        }
    });
}
