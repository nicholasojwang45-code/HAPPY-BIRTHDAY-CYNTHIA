
/* =====================================================
   LOVE IN MOTION
   CYNTHIA'S MAGICAL GARDEN
   PREMIUM FLOWER ANIMATION ENGINE
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. ELEMENTS AND SETTINGS
    // ==========================================

    const flowerContainer = document.getElementById("flowerRain");
    const particleContainer = document.getElementById("gardenParticles");

    const revealButton = document.getElementById("revealMessage");
    const hiddenMessage = document.getElementById("hiddenMessage");

    const gardenHeart = document.querySelector(".garden-heart");

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const isMobile = window.matchMedia(
        "(max-width: 768px)"
    ).matches;

    const flowers = [
        "🌹",
        "🌸",
        "🌺",
        "🌷",
        "💮",
        "🩷",
        "🌼",
        "🌻",
        "💐"
    ];

    const maxFlowers = isMobile ? 18 : 35;
    const maxParticles = isMobile ? 12 : 25;

    let flowerInterval = null;
    let particleInterval = null;

    let isPageVisible = !document.hidden;

    // Keep track of animation timers
    const activeTimers = new Set();

    // ==========================================
    // 2. TIMER MANAGEMENT
    // ==========================================

    function scheduleCleanup(callback, delay) {

        const timer = setTimeout(() => {

            activeTimers.delete(timer);

            callback();

        }, delay);

        activeTimers.add(timer);

        return timer;
    }

    function clearAllTimers() {

        activeTimers.forEach(timer => clearTimeout(timer));

        activeTimers.clear();
    }

    // ==========================================
    // 3. FLOWER CREATION
    // ==========================================

    function createFlower(options = {}) {

        if (!flowerContainer || !isPageVisible) return;

        const currentFlowers =
            flowerContainer.querySelectorAll(".falling-flower").length;

        if (currentFlowers >= maxFlowers) return;

        const flower = document.createElement("span");

        flower.className = "falling-flower";

        flower.setAttribute("aria-hidden", "true");

        flower.textContent =
            flowers[Math.floor(Math.random() * flowers.length)];

        const size = options.size || (15 + Math.random() * 25);

        const duration = options.duration || (7 + Math.random() * 8);

        const horizontalPosition = Math.random() * 100;

        const sway = (Math.random() - 0.5) * 180;

        flower.style.left = `${horizontalPosition}vw`;

        flower.style.fontSize = `${size}px`;

        flower.style.animationDuration = `${duration}s`;

        flower.style.setProperty("--sway", `${sway}px`);

        if (options.burst) {

            flower.classList.add("flower-burst");

            flower.style.top = "-40px";

        }

        flowerContainer.appendChild(flower);

        // Automatically remove flower after animation
        const removeFlower = () => {

            flower.remove();

        };

        flower.addEventListener(
            "animationend",
            removeFlower,
            { once: true }
        );

        // Fallback cleanup
        scheduleCleanup(removeFlower, (duration + 2) * 1000);
    }

    // ==========================================
    // 4. CONTINUOUS FLOWER RAIN
    // ==========================================

    function startFlowerRain() {

        if (
            !flowerContainer ||
            prefersReducedMotion ||
            flowerInterval
        ) {
            return;
        }

        flowerInterval = setInterval(() => {

            createFlower();

        }, isMobile ? 1100 : 550);

        // Initial flower shower
        const initialCount = isMobile ? 6 : 14;

        for (let i = 0; i < initialCount; i++) {

            scheduleCleanup(() => {
                createFlower();
            }, i * 180);

        }
    }

    function stopFlowerRain() {

        if (flowerInterval) {

            clearInterval(flowerInterval);

            flowerInterval = null;

        }
    }

    // ==========================================
    // 5. SPECIAL FLOWER BURST
    // ==========================================

    function flowerBurst() {

        if (!flowerContainer || prefersReducedMotion || !isPageVisible) {
            return;
        }

        const burstCount = isMobile ? 18 : 35;

        for (let i = 0; i < burstCount; i++) {

            scheduleCleanup(() => {

                createFlower({
                    burst: true,
                    size: 20 + Math.random() * 25,
                    duration: 4 + Math.random() * 4
                });

            }, i * 65);

        }
    }

    // ==========================================
    // 6. GLOWING GARDEN PARTICLES
    // ==========================================

    function createParticle() {

        if (
            !particleContainer ||
            !isPageVisible ||
            prefersReducedMotion
        ) {
            return;
        }

        const currentParticles =
            particleContainer.querySelectorAll(".garden-particle").length;

        if (currentParticles >= maxParticles) return;

        const particle = document.createElement("span");

        particle.className = "garden-particle";

        particle.setAttribute("aria-hidden", "true");

        particle.style.left = `${Math.random() * 100}%`;

        particle.style.top = `${Math.random() * 100}%`;

        particle.style.animationDuration =
            `${3 + Math.random() * 4}s`;

        particle.style.animationDelay =
            `${Math.random() * 2}s`;

        particleContainer.appendChild(particle);

        // Remove particle after its animation
        scheduleCleanup(() => {

            particle.remove();

        }, 8000);
    }

    function startParticles() {

        if (
            !particleContainer ||
            prefersReducedMotion ||
            particleInterval
        ) {
            return;
        }

        for (let i = 0; i < (isMobile ? 8 : 18); i++) {

            createParticle();

        }

        particleInterval = setInterval(
            createParticle,
            isMobile ? 1500 : 850
        );
    }

    function stopParticles() {

        if (particleInterval) {

            clearInterval(particleInterval);

            particleInterval = null;

        }
    }

    // ==========================================
    // 7. REVEAL CYNTHIA'S SECRET MESSAGE
    // ==========================================

    if (revealButton && hiddenMessage) {

        revealButton.setAttribute("aria-controls", "hiddenMessage");

        revealButton.setAttribute("aria-expanded", "false");

        hiddenMessage.setAttribute("aria-hidden", "true");

        revealButton.addEventListener("click", () => {

            const isVisible =
                hiddenMessage.classList.contains("show");

            if (!isVisible) {

                // Open the message
                hiddenMessage.classList.add("show");

                hiddenMessage.setAttribute("aria-hidden", "false");

                revealButton.setAttribute("aria-expanded", "true");

                revealButton.textContent =
                    "♥ Your Special Message Is Open";

                // Trigger flower celebration
                flowerBurst();

                // Scroll to the message
                scheduleCleanup(() => {

                    hiddenMessage.scrollIntoView({

                        behavior: prefersReducedMotion ? "auto" : "smooth",

                        block: "center"

                    });

                }, 300);

            } else {

                // Close the message
                hiddenMessage.classList.remove("show");

                hiddenMessage.setAttribute("aria-hidden", "true");

                revealButton.setAttribute("aria-expanded", "false");

                revealButton.textContent =
                    "♡ Open Your Special Surprise";

            }

        });
    }

    // ==========================================
    // 8. INTERACTIVE GARDEN HEART
    // ==========================================

    if (gardenHeart) {

        gardenHeart.setAttribute("role", "button");

        gardenHeart.setAttribute("tabindex", "0");

        gardenHeart.setAttribute(
            "aria-label",
            "Click to release a beautiful flower celebration"
        );

        function activateGardenHeart() {

            if (gardenHeart.classList.contains("heart-active")) {
                return;
            }

            gardenHeart.classList.add("heart-active");

            flowerBurst();

            scheduleCleanup(() => {

                gardenHeart.classList.remove("heart-active");

            }, 500);

        }

        gardenHeart.addEventListener("click", activateGardenHeart);

        gardenHeart.addEventListener("keydown", event => {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                activateGardenHeart();

            }

        });

    }

    // ==========================================
    // 9. PAGE VISIBILITY MANAGEMENT
    // ==========================================

    document.addEventListener("visibilitychange", () => {

        isPageVisible = !document.hidden;

        if (document.hidden) {

            stopFlowerRain();

            stopParticles();

            clearAllTimers();

        } else {

            startFlowerRain();

            startParticles();

        }

    });

    // ==========================================
    // 10. START THE MAGICAL GARDEN
    // ==========================================

    if (!prefersReducedMotion) {

        startFlowerRain();

        startParticles();

    }

    console.log(
        "Cynthia's Magical Garden is blooming with love! 🌹❤️"
    );

});
