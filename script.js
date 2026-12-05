
// ==========================================
// PERSONAL INFORMATION
// ==========================================

// Change this to your actual relationship date.
// Year, Month, Day, Hour, Minute
// January = 0, February = 1, etc.

const startDate = new Date(2026, 10, 5, 11, 10);


// Your personalized love letter

const loveLetter =
    "Happy One Month Anniversary, Babyyy!\n\n" +

    "It's crazy how much happiness you have " +
    "brought into my life in just one month.\n\n" +

    "Every conversation, every laugh, and " +
    "every little moment with you has become " +
    "something I cherish so much.\n\n" +

    "Thank you for being you, for making me " +
    "smile, and for giving me another reason " +
    "to look forward to tomorrow.\n\n" +

    "I can't wait to experience more of life " +
    "with you and create even more beautiful " +
    "memories together.\n\n" +

    "One month down, many more to gooo!\n\n" +

    "I love you for infinity & beyonddd!!";


// Pictures

const photos = [
    "images/photo1.png",
    "images/photo2.png",
    "images/photo3.png"
];


// Picture captions

const captions = [
    "Where our story began.",
    "A moment I'll always remember.",
    "My favorite person."
];


// 30 Reasons Why I Love You

const reasons = [
    "Your beautiful smile.",
    "The way you make me laugh.",
    "How comfortable I feel around you.",
    "The way you brighten my day.",
    "How much you care.",
    "Your sense of humor.",
    "The little things you do.",
    "How you make ordinary moments special.",
    "The sound of your voice.",
    "Your kindness.",
    "The way you listen to me.",
    "Your amazing personality.",
    "Our late-night conversations.",
    "The memories we make together.",
    "How I can be myself around you.",
    "Your beauty.",
    "The way you make me smile.",
    "Your thoughtfulness.",
    "Your playful side.",
    "How excited I get to see you.",
    "The way we laugh together.",
    "Your encouragement.",
    "Your patience.",
    "The happiness you bring me.",
    "Your beautiful eyes.",
    "The way you understand me.",
    "How special you make me feel.",
    "All the adventures ahead of us.",
    "The person you are.",
    "Simply because you're you."
];


// ==========================================
// VARIABLES
// ==========================================

let currentScreen = 1;
let currentPhoto = 0;
let currentReason = 0;
let typingIndex = 0;
let typingTimer;
let envelopeTimer;

const music =
    document.getElementById("backgroundMusic");

const musicButton =
    document.getElementById("musicButton");

music.volume = 0.3;


// ==========================================
// SCREEN NAVIGATION
// ==========================================

function showScreen(screenNumber) {

    // Stop any unfinished animations

    clearTimeout(typingTimer);
    clearTimeout(envelopeTimer);

    document.getElementById("openButton")
        .disabled = false;

    // Get all screens

    let screens =
        document.querySelectorAll(".screen");

    // Hide every screen

    for (let i = 0; i < screens.length; i++) {

        screens[i].classList.remove("active");

    }

    // Display the selected screen

    document.getElementById(
        "screen" + screenNumber
    ).classList.add("active");

    currentScreen = screenNumber;


    // Update page indicators

    let dots = document.querySelectorAll(".dot");

    for (let i = 0; i < dots.length; i++) {

        dots[i].classList.remove("selected");

    }

    dots[screenNumber - 1]
        .classList.add("selected");


    // Start typing when the letter appears

    if (screenNumber === 2) {

        typingIndex = 0;

        document.getElementById("letterText")
            .innerText = "";

        typeLetter();

    }

    // Reset envelope when returning home

    if (screenNumber === 1) {

        document.getElementById("envelope")
            .classList.remove("open");

    }

    window.scrollTo(0, 0);

}


// ==========================================
// OPEN THE ENVELOPE
// ==========================================

function openLetter() {

    document.getElementById("openButton")
        .disabled = true;

    document.getElementById("envelope")
        .classList.add("open");

    // Start music after the user clicks

    playMusic();

    // Wait for the envelope animation

    envelopeTimer = setTimeout(function() {

        showScreen(2);

    }, 1200);

}


// ==========================================
// TYPEWRITER EFFECT
// ==========================================

function typeLetter() {

    if (typingIndex < loveLetter.length) {

        document.getElementById("letterText")
            .innerText += loveLetter.charAt(typingIndex);

        typingIndex++;

        typingTimer = setTimeout(typeLetter, 25);

    }

}


// ==========================================
// BACKGROUND MUSIC
// ==========================================

function playMusic() {

    music.play().catch(function(error) {

        console.log("Music could not play:", error);

    });

}


function toggleMusic() {

    if (music.paused) {

        playMusic();

    } else {

        music.pause();

    }

}


// Keep the music button synchronized

music.addEventListener("play", function() {

    musicButton.innerText = "⏸";

});

music.addEventListener("pause", function() {

    musicButton.innerText = "🎵";

});


// ==========================================
// PHOTO SLIDESHOW
// ==========================================

function updatePhoto() {

    document.getElementById("photo").src =
        photos[currentPhoto];

    document.getElementById("photoCaption")
        .innerText = captions[currentPhoto];

    document.getElementById("photoNumber")
        .innerText =
        (currentPhoto + 1) + " / " + photos.length;

}


function nextPhoto() {

    currentPhoto++;

    if (currentPhoto === photos.length) {

        currentPhoto = 0;

    }

    updatePhoto();

}


function previousPhoto() {

    currentPhoto--;

    if (currentPhoto < 0) {

        currentPhoto = photos.length - 1;

    }

    updatePhoto();

}


// ==========================================
// RELATIONSHIP COUNTER
// ==========================================

function updateCounter() {

    let now = new Date();

    let difference = now - startDate;

    // Prevent negative numbers

    if (difference < 0) {

        difference = 0;

    }

    let days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    let hours = Math.floor(
        difference / (1000 * 60 * 60)
    ) % 24;

    let minutes = Math.floor(
        difference / (1000 * 60)
    ) % 60;

    let seconds = Math.floor(
        difference / 1000
    ) % 60;


    document.getElementById("days")
        .innerText = days;

    document.getElementById("hours")
        .innerText = hours;

    document.getElementById("minutes")
        .innerText = minutes;

    document.getElementById("seconds")
        .innerText = seconds;

}


// Update the counter every second

updateCounter();

setInterval(updateCounter, 1000);


// ==========================================
// 30 REASONS WHY I LOVE YOU
// ==========================================

function updateReason() {

    document.getElementById("reasonText")
        .innerText = reasons[currentReason];

    document.getElementById("noteNumber")
        .innerText =
        "LOVE NOTE " + (currentReason + 1) +
        " OF " + reasons.length;

    let percentage =
        ((currentReason + 1) / reasons.length) * 100;

    document.getElementById("progress")
        .style.width = percentage + "%";


    if (currentReason === reasons.length - 1) {

        document.getElementById("reasonButton")
            .innerText = "Your Next Surprise";

    } else {

        document.getElementById("reasonButton")
            .innerText = "Reveal Another Reason ♡";

    }

}


function nextReason() {

    if (currentReason < reasons.length - 1) {

        currentReason++;

        updateReason();

    } else {

        showScreen(6);

    }

}


// ==========================================
// FLOATING HEARTS
// ==========================================

function createHeart() {

    let heart = document.createElement("span");

    heart.classList.add("floatingHeart");

    heart.innerText = "♥";

    // Random horizontal position

    heart.style.left =
        Math.random() * 100 + "%";

    // Random heart size

    heart.style.fontSize =
        (Math.random() * 20 + 10) + "px";

    // Random animation duration

    heart.style.animationDuration =
        (Math.random() * 4 + 4) + "s";

    document.getElementById("floatingHearts")
        .appendChild(heart);

    // Remove the heart after its animation

    heart.addEventListener("animationend", function() {

        heart.remove();

    });

}


// Create a new heart every 500 milliseconds

if (!window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches) {

    setInterval(createHeart, 500);

}


// ==========================================
// RESTART WEBSITE
// ==========================================

function restartWebsite() {

    currentPhoto = 0;
    currentReason = 0;
    typingIndex = 0;

    updatePhoto();
    updateReason();

    music.pause();
    music.currentTime = 0;

    showScreen(1);

}
