const typingText = document.getElementById("typing-text");

const titles = [
    "Python Developer.",
    "Software Developer.",
    "Problem Solver."
];

let titleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {
    const currentTitle = titles[titleIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingText.textContent = currentTitle.substring(0, characterIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && characterIndex === currentTitle.length) {
        deleting = true;
        speed = 1500;
    } else if (deleting && characterIndex === 0) {
        deleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        speed = 500;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();
