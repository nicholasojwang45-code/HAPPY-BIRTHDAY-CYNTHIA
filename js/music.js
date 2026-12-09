
/* =====================================================
   LOVE IN MOTION
   UNIVERSAL BIRTHDAY WEBSITE MUSIC CONTROLLER
   Dedicated to Cynthia ❤️
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // GET MUSIC ELEMENTS
    // ==========================================

    const music = document.getElementById("backgroundMusic");

    const musicButtons = document.querySelectorAll(
        "#musicToggle, #musicButton, .music-button"
    );

    const musicIcons = document.querySelectorAll(
        "#musicIcon, .music-icon"
    );

    const musicTexts = document.querySelectorAll(
        "#musicText, .music-text"
    );

    if (!music) {
        console.warn("LOVE IN MOTION: Background music was not found.");
        return;
    }

    if (musicButtons.length === 0) {
        console.warn("LOVE IN MOTION: No music control button was found.");
    }

    // ==========================================
    // MUSIC SETTINGS
    // ==========================================

    music.loop = true;
    music.volume = 0.45;

    // Store mute preference across page navigation
    const MUTE_KEY = "loveInMotionMusicMuted";

    let isMuted = false;

    try {
        isMuted = localStorage.getItem(MUTE_KEY) === "true";
    } catch (error) {
        console.warn("Music preference storage is unavailable.");
    }

    music.muted = isMuted;

    // ==========================================
    // UPDATE MUSIC BUTTONS
    // ==========================================

    function updateMusicUI() {

        const playing = !music.paused;
        const muted = music.muted;

        musicButtons.forEach(button => {

            button.classList.toggle("music-playing", playing);
            button.classList.toggle("music-muted", muted);

            button.setAttribute(
                "aria-label",
                muted
                    ? "Unmute music"
                    : playing
                        ? "Pause music"
                        : "Play music"
            );

            button.setAttribute(
                "aria-pressed",
                String(playing && !muted)
            );

            button.title = muted
                ? "Unmute music"
                : playing
                    ? "Pause music"
                    : "Play music";
        });

        musicIcons.forEach(icon => {

            icon.textContent = muted
                ? "🔇"
                : playing
                    ? "♫"
                    : "♪";

        });

        musicTexts.forEach(text => {

            text.textContent = muted
                ? "Unmute Music"
                : playing
                    ? "Pause Music"
                    : "Play Music";

        });
    }

    // ==========================================
    // SAVE MUTE PREFERENCE
    // ==========================================

    function saveMutePreference() {

        try {
            localStorage.setItem(MUTE_KEY, String(music.muted));
        } catch (error) {
            console.warn("Could not save music preference.");
        }

    }

    // ==========================================
    // PLAY MUSIC
    // ==========================================

    async function playMusic() {

        try {

            await music.play();

            updateMusicUI();

            return true;

        } catch (error) {

            // Browsers may block automatic playback
            console.info(
                "LOVE IN MOTION: Playback requires user interaction.",
                error
            );

            updateMusicUI();

            return false;
        }
    }

    // ==========================================
    // PAUSE MUSIC
    // ==========================================

    function pauseMusic() {

        music.pause();

        updateMusicUI();
    }

    // ==========================================
    // MUTE / UNMUTE MUSIC
    // ==========================================

    function toggleMute() {

        music.muted = !music.muted;

        saveMutePreference();

        updateMusicUI();

        // If she unmutes while music is paused,
        // try to start playback.
        if (!music.muted && music.paused) {
            playMusic();
        }
    }

    // ==========================================
    // MUSIC BUTTON ACTION
    // ==========================================

    musicButtons.forEach(button => {

        button.addEventListener("click", async () => {

            // If currently muted, unmute first
            if (music.muted) {

                music.muted = false;
                saveMutePreference();

                if (music.paused) {
                    await playMusic();
                }

                updateMusicUI();
                return;
            }

            // If music is playing, pause it
            if (!music.paused) {

                pauseMusic();
                return;
            }

            // Otherwise, start playing
            await playMusic();

        });

    });

    // ==========================================
    // AUTOMATIC PLAYBACK
    // ==========================================

    async function attemptAutomaticPlayback() {

        if (music.muted) {
            updateMusicUI();
            return;
        }

        await playMusic();
    }

    // Attempt autoplay when the page opens
    attemptAutomaticPlayback();

    // If autoplay was blocked, wait for the first
    // visitor interaction with the page.
    function startAfterInteraction() {

        if (music.paused && !music.muted) {
            playMusic();
        }

        document.removeEventListener(
            "pointerdown",
            startAfterInteraction
        );

        document.removeEventListener(
            "keydown",
            startAfterInteraction
        );

    }

    document.addEventListener(
        "pointerdown",
        startAfterInteraction,
        { once: true }
    );

    document.addEventListener(
        "keydown",
        startAfterInteraction,
        { once: true }
    );

    // ==========================================
    // LISTEN TO MUSIC EVENTS
    // ==========================================

    music.addEventListener("play", updateMusicUI);

    music.addEventListener("pause", updateMusicUI);

    music.addEventListener("volumechange", updateMusicUI);

    music.addEventListener("ended", updateMusicUI);

    music.addEventListener("error", () => {

        console.error(
            "LOVE IN MOTION: Music file could not be loaded. Check its path."
        );

        updateMusicUI();

    });

    // Initial button appearance
    updateMusicUI();

});