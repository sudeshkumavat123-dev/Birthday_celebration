
/* ==========================================
   PRINCESS PRAJUU - BIRTHDAY EXPERIENCE
   Made with love by Sudesh ❤️
========================================== */

/* ELEMENTS */

const welcomeScreen = document.getElementById("welcomeScreen");
const fireworksScreen = document.getElementById("fireworksScreen");
const celebrationScreen = document.getElementById("celebrationScreen");
const cakeScreen = document.getElementById("cakeScreen");
const surpriseScreen = document.getElementById("surpriseScreen");

const fireworksCanvas = document.getElementById("fireworksCanvas");
const fireworksTitle = document.getElementById("fireworksTitle");

const startBtn = document.getElementById("startBtn");
const cakeBtn = document.getElementById("cakeBtn");
const blowBtn = document.getElementById("blowBtn");
const cutBtn = document.getElementById("cutBtn");

const musicBtn = document.getElementById("musicBtn");
const birthdayMusic = document.getElementById("birthdayMusic");

const decorations = document.getElementById("decorations");
const cakeContainer = document.getElementById("cakeContainer");

const cakeInstruction = document.getElementById("cakeInstruction");
const cakeStatus = document.getElementById("cakeStatus");

const giftBox = document.getElementById("giftBox");
const giftClickText = document.getElementById("giftClickText");
const finalMessage = document.getElementById("finalMessage");


/* SCREEN TRANSITIONS */

function showScreen(screen) {
    if (!screen) return;

    document.querySelectorAll(".screen").forEach(function(item) {
        item.classList.remove("active");
    });

    if (fireworksScreen) {
        fireworksScreen.classList.remove("active");
    }

    screen.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* FLOATING DECORATIONS */

const decorationItems = [
    "💗", "💜", "🌸", "✨",
    "🦋", "💕", "🌷", "⭐",
    "🎀", "👑"
];

function createFloatingDecoration() {
    if (!decorations) return;

    const item = document.createElement("div");

    item.className = "decoration";
    item.textContent =
        decorationItems[Math.floor(Math.random() * decorationItems.length)];

    item.style.left = Math.random() * 100 + "%";
    item.style.animationDuration = (Math.random() * 7 + 7) + "s";
    item.style.fontSize = (Math.random() * 20 + 18) + "px";

    decorations.appendChild(item);

    setTimeout(function() {
        item.remove();
    }, 15000);
}

for (let i = 0; i < 15; i++) {
    setTimeout(createFloatingDecoration, i * 250);
}

setInterval(createFloatingDecoration, 700);


/* MUSIC CONTROL */

function updateMusicButton(playing) {
    if (!musicBtn) return;

    musicBtn.textContent = playing ? "♫ Music On" : "♫ Music Off";

    musicBtn.classList.toggle("music-on", playing);

    musicBtn.setAttribute(
        "aria-label",
        playing ? "Turn birthday music off" : "Turn birthday music on"
    );
}

async function playMusic() {
    if (!birthdayMusic) return false;

    try {
        await birthdayMusic.play();
        updateMusicButton(true);
        return true;
    } catch (error) {
        updateMusicButton(false);
        console.warn("Music could not be played:", error);
        return false;
    }
}

if (musicBtn && birthdayMusic) {
    musicBtn.addEventListener("click", async function() {
        if (birthdayMusic.paused) {
            const played = await playMusic();

            if (!played) {
                musicBtn.title = "Check that birthday.mp3 is in the website folder.";
            }
        } else {
            birthdayMusic.pause();
            updateMusicButton(false);
        }
    });

    birthdayMusic.addEventListener("pause", function() {
        updateMusicButton(false);
    });

    birthdayMusic.addEventListener("play", function() {
        updateMusicButton(true);
    });

    birthdayMusic.addEventListener("error", function() {
        updateMusicButton(false);
        console.warn("Could not load birthday.mp3. Check its file location.");
    });
}


/* ==========================================
   CINEMATIC FIREWORKS SHOW 🎆
========================================== */

let fireworksAnimationId = null;
let fireworksResizeHandler = null;

function startFireworksShow() {
    return new Promise(function(resolve) {
        if (!fireworksCanvas || !fireworksTitle) {
            showScreen(celebrationScreen);
            createConfetti(80);
            resolve();
            return;
        }

        const canvas = fireworksCanvas;
        const ctx = canvas.getContext("2d");

        if (!ctx) {
            showScreen(celebrationScreen);
            createConfetti(80);
            resolve();
            return;
        }

        let particles = [];
        let stars = [];
        let lastLaunch = 0;

        const duration = 7500;
        const startTime = performance.now();

        const colors = [
            "#ff83c8",
            "#c69aff",
            "#ffd76a",
            "#ffffff",
            "#ff65a8",
            "#a9e7ff"
        ];

        fireworksTitle.classList.remove("show");

        function resizeCanvas() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;

            canvas.style.width = window.innerWidth + "px";
            canvas.style.height = window.innerHeight + "px";

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            stars = [];

            for (let i = 0; i < 100; i++) {
                stars.push({
                    x: Math.random() * window.innerWidth,
                    y: Math.random() * window.innerHeight,
                    size: Math.random() * 2 + 0.5
                });
            }
        }

        resizeCanvas();

        fireworksResizeHandler = resizeCanvas;
        window.addEventListener("resize", fireworksResizeHandler);

        function launchFirework() {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight * 0.55 + 40;

            const color = colors[
                Math.floor(Math.random() * colors.length)
            ];

            const count = 65;

            for (let i = 0; i < count; i++) {
                const angle = (Math.PI * 2 * i) / count;
                const speed = Math.random() * 4 + 1.5;

                particles.push({
                    x: x,
                    y: y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    alpha: 1,
                    size: Math.random() * 2.5 + 1,
                    color: color
                });
            }
        }

        function animate(timestamp) {
            const elapsed = timestamp - startTime;

            ctx.clearRect(
                0,
                0,
                window.innerWidth,
                window.innerHeight
            );

            /* TWINKLING STARS */

            stars.forEach(function(star) {
                ctx.beginPath();

                ctx.arc(
                    star.x,
                    star.y,
                    star.size,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle =
                    "rgba(255,255,255," +
                    (0.3 + Math.random() * 0.7) + ")";

                ctx.fill();
            });

            /* FIREWORKS LAUNCH */

            if (timestamp - lastLaunch > 550 && elapsed < 6500) {
                launchFirework();
                lastLaunch = timestamp;
            }

            /* PARTICLE ANIMATION */

            particles.forEach(function(particle) {
                particle.x += particle.vx;
                particle.y += particle.vy;

                particle.vy += 0.025;
                particle.alpha -= 0.009;

                ctx.globalAlpha = Math.max(0, particle.alpha);

                ctx.beginPath();

                ctx.arc(
                    particle.x,
                    particle.y,
                    particle.size,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle = particle.color;
                ctx.shadowBlur = 15;
                ctx.shadowColor = particle.color;

                ctx.fill();
            });

            ctx.globalAlpha = 1;
            ctx.shadowBlur = 0;

            particles = particles.filter(function(particle) {
                return particle.alpha > 0;
            });

            /* BIRTHDAY TITLE REVEAL */

            if (elapsed > 4500 && !fireworksTitle.classList.contains("show")) {
                fireworksTitle.classList.add("show");
            }

            if (elapsed < duration) {
                fireworksAnimationId = requestAnimationFrame(animate);
            } else {
                finishFireworks();
            }
        }

        function finishFireworks() {
            if (fireworksAnimationId !== null) {
                cancelAnimationFrame(fireworksAnimationId);
                fireworksAnimationId = null;
            }

            if (fireworksResizeHandler) {
                window.removeEventListener("resize", fireworksResizeHandler);
                fireworksResizeHandler = null;
            }

            setTimeout(function() {
                showScreen(celebrationScreen);
                createConfetti(80);
                resolve();
            }, 1200);
        }

        fireworksAnimationId = requestAnimationFrame(animate);
    });
}


/* WELCOME → FIREWORKS → CELEBRATION */

let birthdayStarted = false;

if (startBtn) {
    startBtn.addEventListener("click", async function() {
        if (birthdayStarted) return;

        birthdayStarted = true;
        startBtn.disabled = true;
        startBtn.textContent = "Get Ready for the Magic... ✨";

        // Music begins after the user's button click.
        playMusic();

        showScreen(fireworksScreen);
        await startFireworksShow();
    });
}


/* CELEBRATION → CAKE */

if (cakeBtn) {
    cakeBtn.addEventListener("click", function() {
        showScreen(cakeScreen);

        cakeInstruction.textContent =
            "Close your eyes, make a beautiful wish and get ready! 💗";
    });
}


/* BLOW CANDLES */

let candlesBlown = false;

if (blowBtn) {
    blowBtn.addEventListener("click", function() {
        if (candlesBlown) return;

        const flames = document.querySelectorAll(".flame");

        flames.forEach(function(flame, index) {
            setTimeout(function() {
                flame.style.opacity = "0";
                flame.style.transform = "translateY(-20px) scale(0)";
            }, index * 250);
        });

        candlesBlown = true;
        blowBtn.disabled = true;

        cakeInstruction.textContent =
            "Your beautiful wish is on its way, Princess! 💜";

        cakeStatus.textContent =
            "Yayyy! You made your wish! ✨";

        createConfetti(40);

        setTimeout(function() {
            cutBtn.disabled = false;

            cakeInstruction.textContent =
                "Now it's time to cut your birthday cake! 🎂";
        }, 1500);
    });
}


/* CUT CAKE → SURPRISE */

if (cutBtn) {
    cutBtn.addEventListener("click", function() {
        if (!candlesBlown || cutBtn.disabled) return;

        cutBtn.disabled = true;

        cakeContainer.classList.add("cake-cut");

        cakeStatus.textContent =
            "Happy Birthday Princess Prajuu! 🎂💗";

        cakeInstruction.textContent =
            "This beautiful celebration is all yours! 👑";

        createConfetti(100);
        createFloatingBalloons(15);

        setTimeout(function() {
            showScreen(surpriseScreen);

            createConfetti(100);
            createFloatingBalloons(15);
        }, 2300);
    });
}


/* CONFETTI EFFECT */

function createConfetti(amount) {
    const colors = [
        "#ff9ec5",
        "#c59bff",
        "#ffe6a8",
        "#ffffff",
        "#e9a7df"
    ];

    for (let i = 0; i < amount; i++) {
        const piece = document.createElement("div");

        piece.className = "confetti";
        piece.style.left = Math.random() * 100 + "vw";

        piece.style.width =
            (Math.random() * 10 + 5) + "px";

        piece.style.height =
            (Math.random() * 12 + 6) + "px";

        piece.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.borderRadius =
            Math.random() > 0.5 ? "50%" : "3px";

        piece.style.animationDuration =
            (Math.random() * 2 + 2) + "s";

        document.body.appendChild(piece);

        setTimeout(function() {
            piece.remove();
        }, 4500);
    }
}


/* FLOATING BALLOONS */

function createFloatingBalloons(amount) {
    const balloonItems = ["🎈", "🎀", "💗", "💜"];

    for (let i = 0; i < amount; i++) {
        const balloon = document.createElement("div");

        balloon.textContent =
            balloonItems[Math.floor(Math.random() * balloonItems.length)];

        balloon.style.position = "fixed";
        balloon.style.left = Math.random() * 100 + "vw";
        balloon.style.bottom = "-70px";
        balloon.style.fontSize = "35px";
        balloon.style.zIndex = "99999";
        balloon.style.pointerEvents = "none";
        balloon.style.transition =
            "transform 5s linear, opacity 5s";

        document.body.appendChild(balloon);

        requestAnimationFrame(function() {
            balloon.style.transform =
                "translateY(-" + (window.innerHeight + 150) + "px)";

            balloon.style.opacity = "0";
        });

        setTimeout(function() {
            balloon.remove();
        }, 5500);
    }
}


/* MYSTERY GIFT OPENING */

let giftOpened = false;

if (giftBox) {
    giftBox.addEventListener("click", function() {
        if (giftOpened) return;

        giftOpened = true;

        giftBox.classList.add("opened");
        giftBox.disabled = true;

        giftClickText.textContent =
            "A special surprise for our Princess! 💗";

        createConfetti(80);
        createFloatingBalloons(12);

        setTimeout(function() {
            finalMessage.classList.add("show");

            giftClickText.textContent =
                "Your little surprise is finally here! ✨";

            createConfetti(100);
        }, 1100);
    });
}


/* INITIAL SETUP */

showScreen(welcomeScreen);
updateMusicButton(false);

console.log("Princess Prajuu's Birthday World is ready! 💗");
