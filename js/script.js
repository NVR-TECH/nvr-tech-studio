
// =========================================
// NVR TECH - JAVASCRIPT
// Mobile Navigation, Animations and Footer
// =========================================


// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


// Close mobile menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    });

});


// 2. AUTOMATIC COPYRIGHT YEAR

const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();


// 3. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".section-heading, .about-grid, .service-card, " +
    ".project-card, .process-card, .contact-box"
);

revealElements.forEach(element => {

    element.classList.add("reveal");

});

const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {

    revealObserver.observe(element);

});


// 4. CONTACT EMAIL VALIDATION

// NVR TECH Contact Email Configuration

const email = "vjrocks4112@gmail.com";

const contactButton = document.getElementById("contactButton");

if (contactButton) {

    contactButton.href = `mailto:${email}`;

    contactButton.addEventListener("click", (event) => {

        if (!email || email === "YOUR_EMAIL@example.com") {

            event.preventDefault();

            alert(
                "The NVR TECH contact email has not been configured yet. " +
                "Please update the email address before publishing."
            );

        }

    });

}