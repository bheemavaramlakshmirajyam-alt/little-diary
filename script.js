
// FLOATING HEARTS

function createHeart() {
    const heart = document.createElement("div");

    heart.classList.add("floating-heart");
    heart.innerHTML = "💗";
    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration =
        (Math.random() * 3 + 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);
}

setInterval(createHeart, 800);


// SECRET MESSAGE

const secretButton = document.getElementById("secretButton");
const secretMessage = document.getElementById("secretMessage");

if (secretButton && secretMessage) {
    secretButton.addEventListener("click", function () {

        if (secretMessage.style.display === "block") {
            secretMessage.style.display = "none";
            secretButton.innerHTML = "Open My Secret 💗";
        } else {
            secretMessage.style.display = "block";
            secretButton.innerHTML = "Close My Secret 💌";
        }

    });
}


// FINAL SURPRISE

const finalSurpriseButton =
    document.getElementById("finalSurpriseButton");

const finalSurpriseMessage =
    document.getElementById("finalSurpriseMessage");

if (finalSurpriseButton && finalSurpriseMessage) {
    finalSurpriseButton.addEventListener("click", function () {

        if (finalSurpriseMessage.style.display === "block") {
            finalSurpriseMessage.style.display = "none";
            finalSurpriseButton.innerHTML = "One Last Surprise 💝";
        } else {
            finalSurpriseMessage.style.display = "block";
            finalSurpriseButton.innerHTML = "Close Surprise 💗";
        }

    });
}


// WELCOME SCREEN + BACKGROUND MUSIC

const welcomeScreen = document.getElementById("welcomeScreen");
const openDiaryButton = document.getElementById("openDiaryButton");
const diaryMusic = document.getElementById("diaryMusic");

if (welcomeScreen && openDiaryButton) {

    openDiaryButton.addEventListener("click", function () {

        // Hide welcome screen
        welcomeScreen.classList.add("hide");

        // Start background music
        if (diaryMusic) {
            diaryMusic.play().catch(function (error) {
                console.log("Music could not start:", error);
            });
        }

        console.log("Welcome screen closed!");

    });

}

const loveNoteButton =
    document.getElementById("loveNoteButton");

const loveNoteMessage =
    document.getElementById("loveNoteMessage");

if (loveNoteButton && loveNoteMessage) {

    loveNoteButton.addEventListener("click", function () {

        loveNoteMessage.innerHTML =
            "Just like Dudu and Bubu, may our little memories always bring happiness. 🐻💗🐰";

        loveNoteButton.innerHTML = "A Little Love for You 💕";

    });

}
