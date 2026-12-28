const words = [
    "about", "action", "always", "answer", "begin", "better", "bright",
    "build", "change", "clear", "create", "dream", "earth", "energy",
    "family", "future", "great", "happy", "health", "house", "learn",
    "light", "little", "music", "people", "place", "quick", "quiet",
    "river", "school", "simple", "small", "story", "strong", "study",
    "today", "world", "write", "young"
];

const inputField = document.querySelector("#input-field");
const wordContainer = document.querySelector("#word-container");
const timerDisplay = document.querySelector("#timer");
const wpmDisplay = document.querySelector("#wpm");
const accuracyDisplay = document.querySelector("#accuracy");
const resetButton = document.querySelector("#reset");

const testLength = 30;
let testText = "";
let allLetters = [];
let timeLeft = testLength;
let timerId = null;
let startedAt = null;
let finished = false;

function createText() {
    const selectedWords = [];

    for (let i = 0; i < 15; i++) {
        const randomIndex = Math.floor(Math.random() * words.length);
        selectedWords.push(words[randomIndex]);
    }

    testText = selectedWords.join(" ");
    wordContainer.replaceChildren();

    [...testText].forEach((character) => {
        const letter = document.createElement("span");
        letter.className = "letter";
        letter.textContent = character;
        wordContainer.appendChild(letter);
    });

    allLetters = Array.from(document.querySelectorAll(".letter"));
    allLetters[0].classList.add("current");
}

function updateLetters(input) {
    allLetters.forEach((letter, index) => {
        letter.classList.remove("correct", "incorrect", "current");

        if (index < input.length) {
            if (input[index] === letter.textContent) {
                letter.classList.add("correct");
            } else {
                letter.classList.add("incorrect");
            }
        }
    });

    if (input.length < allLetters.length) {
        allLetters[input.length].classList.add("current");
    }

    if (input.length >= allLetters.length) {
        finishTest();
    }
}

function calculateStats() {
    const input = inputField.value;
    let correct = 0;

    for (let i = 0; i < input.length; i++) {
        if (i < testText.length && input[i] === testText[i]) {
            correct++;
        }
    }

    const elapsedSeconds = startedAt
        ? Math.max((Date.now() - startedAt) / 1000, 1)
        : 1;
    const minutes = elapsedSeconds / 60;
    const wpm = minutes ? Math.round((correct / 5) / minutes) : 0;
    const accuracy = input.length
        ? Math.round((correct / input.length) * 100)
        : 100;

    wpmDisplay.textContent = wpm;
    accuracyDisplay.textContent = accuracy;
}

function finishTest() {
    if (finished) return;

    finished = true;
    clearInterval(timerId);
    timerId = null;
    calculateStats();
}

function startTimer() {
    if (timerId || finished) return;

    startedAt = Date.now();
    timerId = setInterval(() => {
        timeLeft = testLength - Math.floor((Date.now() - startedAt) / 1000);

        if (timeLeft < 0) timeLeft = 0;
        timerDisplay.textContent = timeLeft;
        calculateStats();

        if (timeLeft === 0) {
            finishTest();
        }
    }, 250);
}

function resetTest() {
    clearInterval(timerId);
    timerId = null;
    startedAt = null;
    finished = false;
    timeLeft = testLength;
    inputField.value = "";
    timerDisplay.textContent = timeLeft;
    wpmDisplay.textContent = "0";
    accuracyDisplay.textContent = "100";
    createText();
    inputField.focus();
}

inputField.addEventListener("input", () => {
    if (finished) return;

    startTimer();
    updateLetters(inputField.value);
    calculateStats();
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        resetTest();
    }
});

resetButton.addEventListener("click", resetTest);

document.addEventListener("DOMContentLoaded", resetTest);
