// ================= MOBILE NAVIGATION =================


// Get HTML Elements

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


// Open and Close Mobile Menu

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("open");

    // Check Menu Status

    const isOpen = navLinks.classList.contains("open");

    // Update Accessibility Attribute

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// Close Menu After Clicking Navigation Link

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// Close Menu When Clicking Outside

document.addEventListener("click", function(event) {

    if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    }

});