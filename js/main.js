
/* =====================================================
   LOVE IN MOTION
   PREMIUM ROMANTIC ANIMATION ENGINE
   Dedicated to Cynthia ❤️
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // GLOBAL SETTINGS
    // ==========================================

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const isMobile = window.matchMedia(
        "(max-width: 768px)"
    ).matches;

    // Stop decorative animations if reduced motion is requested
    if (prefersReducedMotion) {
        document.querySelectorAll(
            ".surprise-card, .welcome-section h2, .section-heading, .closing-content"
        ).forEach(element => {
            element.classList.add("revealed");
        });

        return;
    }

    // ==========================================
    // FLOATING HEART ANIMATION
    // ==========================================

    const heartContainer = document.getElementById("floatingHearts");

    if (heartContainer) {

        const heartSymbols = ["♥", "♡", "❤", "💕", "💗"];

        const maxHearts = isMobile ? 12 : 22;

        function createHeart() {

            // Prevent excessive hearts on the page
            if (
                heartContainer.querySelectorAll(".floating-heart").length
                >= maxHearts
            ) {
                return;
            }

            const heart = document.createElement("span");

            heart.className = "floating-heart";

            heart.setAttribute("aria-hidden", "true");

            heart.textContent =
                heartSymbols[
                    Math.floor(Math.random() * heartSymbols.length)
                ];

            const horizontalPosition = Math.random() * 100;

            const size = 12 + Math.random() * 22;

            const duration = 7 + Math.random() * 7;

            const delay = Math.random() * 2;

            heart.style.left = `${horizontalPosition}%`;

            heart.style.fontSize = `${size}px`;

            heart.style.animationDuration = `${duration}s`;

            heart.style.animationDelay = `${delay}s`;

            heartContainer.appendChild(heart);

            // Remove the heart when its animation finishes
            const removeHeart = () => {
                heart.remove();
            };

            heart.addEventListener(
                "animationend",
                removeHeart,
                { once: true }
            );

            // Fallback cleanup in case animationend does not fire
            setTimeout(removeHeart, (duration + delay + 1) * 1000);
        }

        // Create hearts at regular intervals
        const heartInterval = setInterval(
            createHeart,
            isMobile ? 1200 : 650
        );

        // Initial hearts
        for (let i = 0; i < (isMobile ? 5 : 12); i++) {
            setTimeout(createHeart, i * 250);
        }

        // Stop generating hearts when the page is hidden
        document.addEventListener("visibilitychange", () => {

            if (document.hidden) {
                clearInterval(heartInterval);
            }

        }, { once: true });
    }

    // ==========================================
    // GLOWING PINK PARTICLES
    // ==========================================

    function createParticle() {

        if (document.hidden) return;

        const maxParticles = isMobile ? 8 : 18;

        const existingParticles =
            document.querySelectorAll(".love-particle").length;

        if (existingParticles >= maxParticles) return;

        const particle = document.createElement("span");

        particle.className = "love-particle";

        particle.setAttribute("aria-hidden", "true");

        const left = Math.random() * 100;

        const top = Math.random() * 100;

        const duration = 3 + Math.random() * 4;

        const size = 3 + Math.random() * 5;

        particle.style.left = `${left}vw`;

        particle.style.top = `${top}vh`;

        particle.style.width = `${size}px`;

        particle.style.height = `${size}px`;

        particle.style.animationDuration = `${duration}s`;

        document.body.appendChild(particle);

        const removeParticle = () => {
            particle.remove();
        };

        particle.addEventListener(
            "animationend",
            removeParticle,
            { once: true }
        );

        // Fallback cleanup
        setTimeout(removeParticle, (duration + 1) * 1000);
    }

    const particleInterval = setInterval(
        createParticle,
        isMobile ? 1600 : 900
    );

    // Stop generating particles when the page is hidden
    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {
            clearInterval(particleInterval);
        }

    }, { once: true });

    // ==========================================
    // SCROLL REVEAL ANIMATIONS
    // ==========================================

    const revealElements = document.querySelectorAll(
        ".surprise-card, " +
        ".welcome-section h2, " +
        ".section-heading, " +
        ".closing-content"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            (entries, observerInstance) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("revealed");

                        observerInstance.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }

        );

        revealElements.forEach(element => {

            element.classList.add("reveal-element");

            observer.observe(element);

        });

    } else {

        // Fallback for older browsers
        revealElements.forEach(element => {
            element.classList.add("revealed");
        });

    }

    // ==========================================
    // PAGE VISIBILITY PERFORMANCE
    // ==========================================

    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {

            document.body.classList.add("page-hidden");

        } else {

            document.body.classList.remove("page-hidden");

        }

    });

});

// =====================================
// MOBILE NAVIGATION MENU
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const menuButton = document.getElementById("mobileMenuToggle");
    const navigation = document.getElementById("mainNav");

    if (menuButton && navigation) {

        menuButton.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle("active");

            menuButton.classList.toggle("active", isOpen);

            menuButton.setAttribute(
                "aria-expanded",
                isOpen ? "true" : "false"
            );

        });

        // Close the menu after selecting a navigation link
        navigation.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {
                navigation.classList.remove("active");
                menuButton.classList.remove("active");
                menuButton.setAttribute("aria-expanded", "false");
            });

        });

    }

});