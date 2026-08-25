/* script.js
   Atharva Musale Portfolio
*/

"use strict";

const menuButton = document.getElementById("menuButton");
const mobileMenu = document.getElementById("mobileMenu");
const mobileLinks = document.querySelectorAll(".mobile-link");
const revealElements = document.querySelectorAll(".reveal");
const navLinks = document.querySelectorAll(
    ".desktop-nav a, .mobile-menu a"
);
const sections = document.querySelectorAll("main section[id]");
const yearElement = document.getElementById("year");

function toggleMobileMenu() {
    const isOpen = !mobileMenu.classList.contains("hidden");

    mobileMenu.classList.toggle("hidden");
    menuButton.setAttribute("aria-expanded", String(!isOpen));
}

function closeMobileMenu() {
    mobileMenu.classList.add("hidden");
    menuButton.setAttribute("aria-expanded", "false");
}

function initializeScrollReveal() {
    const observer = new IntersectionObserver(
        (entries, currentObserver) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.add("visible");
                currentObserver.unobserve(entry.target);
            });
        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach((element) => {
        observer.observe(element);
    });
}

function initializeActiveNavigation() {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }

                navLinks.forEach((link) => {
                    link.classList.remove("active");

                    if (
                        link.getAttribute("href") ===
                        `#${entry.target.id}`
                    ) {
                        link.classList.add("active");
                    }
                });
            });
        },
        {
            rootMargin: "-35% 0px -55% 0px"
        }
    );

    sections.forEach((section) => {
        observer.observe(section);
    });
}

function initializeYear() {
    yearElement.textContent = new Date().getFullYear();
}

function initializeKeyboardNavigation() {
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMobileMenu();
        }
    });
}

menuButton.addEventListener("click", toggleMobileMenu);

mobileLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
        closeMobileMenu();
    }
});

initializeScrollReveal();
initializeActiveNavigation();
initializeYear();
initializeKeyboardNavigation();