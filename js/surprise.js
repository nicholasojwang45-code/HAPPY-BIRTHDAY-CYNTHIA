
document.addEventListener("DOMContentLoaded", () => {

    const revealButton = document.getElementById("surpriseReveal");
    const surpriseMessage = document.getElementById("surpriseMessage");

    if (!revealButton || !surpriseMessage) return;

    revealButton.addEventListener("click", () => {

        const isOpen = surpriseMessage.classList.contains("show");

        if (!isOpen) {
            surpriseMessage.classList.add("show");
            revealButton.innerHTML = "YOUR SURPRISE IS OPENED ❤️";
            revealButton.disabled = true;

            // Create a beautiful heart celebration
            for (let i = 0; i < 25; i++) {
                const heart = document.createElement("span");

                heart.innerHTML = ["❤️", "💕", "💗", "💖", "🌸"][
                    Math.floor(Math.random() * 5)
                ];

                heart.style.position = "fixed";
                heart.style.left = Math.random() * 100 + "vw";
                heart.style.top = "-40px";
                heart.style.fontSize = (15 + Math.random() * 20) + "px";
                heart.style.pointerEvents = "none";
                heart.style.zIndex = "1000";
                heart.style.transition = "transform 4s linear, opacity 4s linear";

                document.body.appendChild(heart);

                requestAnimationFrame(() => {
                    heart.style.transform =
                        `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`;
                    heart.style.opacity = "0";
                });

                setTimeout(() => heart.remove(), 4200);
            }

            setTimeout(() => {
                surpriseMessage.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }, 300);
        }

    });

});
