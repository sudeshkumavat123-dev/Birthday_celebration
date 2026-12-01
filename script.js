
/* ==========================================
   PRINCESS PRAJUU - BIRTHDAY EXPERIENCE
   Made with love by Sudesh ❤️
========================================== */

const welcomeScreen = document.getElementById("welcomeScreen");
const celebrationScreen = document.getElementById("celebrationScreen");
const cakeScreen = document.getElementById("cakeScreen");
const surpriseScreen = document.getElementById("surpriseScreen");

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


/* SCREEN TRANSITION */

function showScreen(screen) {

    document.querySelectorAll(".screen").forEach(function(item) {
        item.classList.remove("active");
    });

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

    const item = document.createElement("div");

    item.className = "decoration";

    item.textContent =
        decorationItems[
            Math.floor(Math.random() * decorationItems.length)
        ];

    item.style.left = Math.random() * 100 + "%";

    item.style.animationDuration =
        (Math.random() * 7 + 7) + "s";

    item.style.fontSize =
        (Math.random() * 20 + 18) + "px";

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

    musicBtn.textContent =
        playing ? "♫ Music On" : "♫ Music Off";

    musicBtn.classList.toggle("music-on", playing);

}

async function playMusic() {

    try {

        await birthdayMusic.play();

        updateMusicButton(true);

    } catch (error) {

        updateMusicButton(false);

        console.error("Music error:", error);

        alert("Please check your music/birthday.mp3 file.");

    }

}

musicBtn.addEventListener("click", function() {

    if (birthdayMusic.paused) {
        playMusic();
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


/* WELCOME */

startBtn.addEventListener("click", function() {

    playMusic();

    showScreen(celebrationScreen);

    createConfetti(35);

});


/* CAKE SCREEN */

cakeBtn.addEventListener("click", function() {

    showScreen(cakeScreen);

    cakeInstruction.textContent =
        "Close your eyes, make a beautiful wish and get ready! 💗";

});


/* BLOW CANDLES */

let candlesBlown = false;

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


/* CUT CAKE */

cutBtn.addEventListener("click", function() {

    if (!candlesBlown) return;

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
            balloonItems[
                Math.floor(Math.random() * balloonItems.length)
            ];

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

giftBox.addEventListener("click", function() {

    if (giftOpened) return;

    giftOpened = true;

    giftBox.classList.add("opened");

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


/* INITIAL SETUP */

document.addEventListener("DOMContentLoaded", function() {

    showScreen(welcomeScreen);

    updateMusicButton(false);

    console.log(
        "Princess Prajuu's Birthday World is ready! 💗"
    );

});
