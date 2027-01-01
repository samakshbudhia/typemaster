const practiceWords = [
    "about", "action", "always", "answer", "begin", "better", "bright",
    "build", "change", "clear", "create", "dream", "earth", "energy",
    "family", "future", "great", "happy", "health", "house", "learn",
    "light", "little", "music", "people", "place", "quick", "quiet",
    "river", "school", "simple", "small", "story", "strong", "study",
    "today", "world", "write", "young"
];

const typingField = document.querySelector("#typing-input");
const passageDisplay = document.querySelector("#typing-passage");
const timeRemainingDisplay = document.querySelector("#time-remaining");
const wordsPerMinuteDisplay = document.querySelector("#words-per-minute");
const accuracyPercentDisplay = document.querySelector("#typing-accuracy");
const restartButton = document.querySelector("#restart-test");

const testDurationSeconds = 30;
const wordsPerRound = 15;
let targetPassage = "";
let characterSpans = [];
let secondsRemaining = testDurationSeconds;
let countdownInterval = null;
let testIsFinished = false;

function buildTypingPassage() {
    const wordsForPassage = [];

    for (let wordIndex = 0; wordIndex < wordsPerRound; wordIndex++) {
        const randomWordIndex = Math.floor(
            Math.random() * practiceWords.length
        );
        wordsForPassage.push(practiceWords[randomWordIndex]);
    }

    targetPassage = wordsForPassage.join(" ");
    passageDisplay.innerText = "";

    [...targetPassage].forEach((passageCharacter) => {
        const characterSpan = document.createElement("span");
        characterSpan.className = "passage-character";
        characterSpan.innerText = passageCharacter;
        passageDisplay.append(characterSpan);
    });

    characterSpans = passageDisplay.querySelectorAll(".passage-character");
    characterSpans[0].classList.add("character-current");
}

function updateCharacterFeedback(typedText) {
    characterSpans.forEach((characterSpan, characterIndex) => {
        characterSpan.classList.remove(
            "character-correct",
            "character-incorrect",
            "character-current"
        );

        if (characterIndex < typedText.length) {
            if (typedText[characterIndex] === characterSpan.innerText) {
                characterSpan.classList.add("character-correct");
            } else {
                characterSpan.classList.add("character-incorrect");
            }
        }
    });

    if (typedText.length < characterSpans.length) {
        characterSpans[typedText.length].classList.add("character-current");
    }

    if (typedText.length >= characterSpans.length) {
        finishTypingTest();
    }
}

function updateTypingStats() {
    const typedText = typingField.value;
    let correctCharacterCount = 0;

    for (
        let characterIndex = 0;
        characterIndex < typedText.length;
        characterIndex++
    ) {
        if (
            characterIndex < targetPassage.length &&
            typedText[characterIndex] === targetPassage[characterIndex]
        ) {
            correctCharacterCount++;
        }
    }

    const secondsElapsed = Math.max(
        testDurationSeconds - secondsRemaining,
        1
    );
    const minutesElapsed = secondsElapsed / 60;
    const wordsPerMinute = Math.round(
        (correctCharacterCount / 5) / minutesElapsed
    );
    let accuracyPercent = 100;
    if (typedText.length > 0) {
        accuracyPercent = Math.round(
            (correctCharacterCount / typedText.length) * 100
        );
    }

    wordsPerMinuteDisplay.innerText = wordsPerMinute;
    accuracyPercentDisplay.innerText = accuracyPercent;
}

function finishTypingTest() {
    if (testIsFinished) return;

    testIsFinished = true;
    clearInterval(countdownInterval);
    countdownInterval = null;
}

function startCountdown() {
    if (countdownInterval || testIsFinished) return;

    countdownInterval = setInterval(() => {
        secondsRemaining--;
        timeRemainingDisplay.innerText = secondsRemaining;
        updateTypingStats();

        if (secondsRemaining <= 0) {
            finishTypingTest();
        }
    }, 1000);
}

function resetTypingTest() {
    clearInterval(countdownInterval);
    countdownInterval = null;
    testIsFinished = false;
    secondsRemaining = testDurationSeconds;
    typingField.value = "";
    timeRemainingDisplay.innerText = secondsRemaining;
    wordsPerMinuteDisplay.innerText = "0";
    accuracyPercentDisplay.innerText = "100";
    buildTypingPassage();
    typingField.focus();
}

typingField.addEventListener("input", () => {
    if (testIsFinished) return;

    startCountdown();
    updateCharacterFeedback(typingField.value);
    updateTypingStats();
});

document.addEventListener("keydown", (keyboardEvent) => {
    if (keyboardEvent.key === "Escape") {
        resetTypingTest();
    }
});

restartButton.addEventListener("click", resetTypingTest);

document.addEventListener("DOMContentLoaded", resetTypingTest);
