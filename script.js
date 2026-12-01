/* =====================================
   JMD TECH & INNOVATION
   JavaScript Functionality
===================================== */

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");
    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// CLOSE MENU AFTER CLICKING A LINK
const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// SCROLL REVEAL ANIMATIONS
const sections = document.querySelectorAll(".section");

sections.forEach(function (section) {
    section.classList.add("reveal");
});

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

sections.forEach(function (section) {
    observer.observe(section);
});

// AUTOMATIC COPYRIGHT YEAR
const copyright = document.querySelector("footer p");

if (copyright) {
    copyright.textContent =
        `© ${new Date().getFullYear()} JMD Tech & Innovation. All rights reserved.`;
}

console.log("JMD Tech & Innovation website is running successfully!");