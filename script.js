/* ==========================================================================
   ROCK PAPER SCISSORS - GAME SCRIPT
   Beginner-friendly, clean, well-commented vanilla JavaScript
   ========================================================================== */

// 1. GAME DATA & CONFIGURATION
// Using an object to store choices, their icons, what they beat, and descriptive win messages.
const choices = {
    rock: {
        name: "Rock",
        icon: "fa-solid fa-hand-back-fist",
        beats: "scissors",
        winMessage: "Rock crushes Scissors"
    },
    paper: {
        name: "Paper",
        icon: "fa-solid fa-hand",
        beats: "rock",
        winMessage: "Paper covers Rock"
    },
    scissors: {
        name: "Scissors",
        icon: "fa-solid fa-hand-scissors",
        beats: "paper",
        winMessage: "Scissors cuts Paper"
    }
};

// 2. GAME STATE
// Track player score, tie count, and computer score
let scores = {
    player: 0,
    ties: 0,
    computer: 0
};

// 3. DOM ELEMENTS
// Selecting HTML elements by their IDs and classes
const playerScoreEl = document.getElementById("player-score");
const tieScoreEl = document.getElementById("tie-score");
const computerScoreEl = document.getElementById("computer-score");

const playerDisplayEl = document.getElementById("player-display");
const computerDisplayEl = document.getElementById("computer-display");
const playerChoiceNameEl = document.getElementById("player-choice-name");
const computerChoiceNameEl = document.getElementById("computer-choice-name");

const resultBannerEl = document.getElementById("result-banner");
const resultHeadingEl = document.getElementById("result-heading");
const resultMessageEl = document.getElementById("result-message");

const choiceButtons = document.querySelectorAll(".choice-btn");
const resetBtn = document.getElementById("reset-btn");

// 4. HELPER FUNCTIONS

/**
 * Randomly pick a choice for the computer ("rock", "paper", or "scissors")
 */
function getComputerChoice() {
    const choiceKeys = Object.keys(choices); // ["rock", "paper", "scissors"]
    const randomIndex = Math.floor(Math.random() * choiceKeys.length);
    return choiceKeys[randomIndex];
}

/**
 * Determine round winner
 * Returns: "win" (player won), "lose" (computer won), or "draw"
 */
function determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return "draw";
    }
    if (choices[playerChoice].beats === computerChoice) {
        return "win";
    }
    return "lose";
}

/**
 * Update the battle arena cards showing what each player picked
 */
function updateArena(playerChoice, computerChoice) {
    const player = choices[playerChoice];
    const computer = choices[computerChoice];

    // Update Player Arena Display
    playerDisplayEl.innerHTML = `<i class="${player.icon}"></i>`;
    playerDisplayEl.className = `choice-circle choice-${playerChoice} pop-anim`;
    playerChoiceNameEl.innerText = player.name;

    // Update Computer Arena Display
    computerDisplayEl.innerHTML = `<i class="${computer.icon}"></i>`;
    computerDisplayEl.className = `choice-circle computer-circle choice-${computerChoice} pop-anim`;
    computerChoiceNameEl.innerText = computer.name;

    // Remove animation class after it plays so it can be retriggered on next move
    setTimeout(() => {
        playerDisplayEl.classList.remove("pop-anim");
        computerDisplayEl.classList.remove("pop-anim");
    }, 400);
}

/**
 * Update the result announcement banner with colors and text
 */
function updateResultBanner(result, playerChoice, computerChoice) {
    // Reset banner modifier classes
    resultBannerEl.className = "result-banner";

    if (result === "win") {
        resultBannerEl.classList.add("result-win");
        resultHeadingEl.innerText = "You Won! 🎉";
        resultMessageEl.innerText = `${choices[playerChoice].winMessage} — Great move!`;
    } else if (result === "lose") {
        resultBannerEl.classList.add("result-lose");
        resultHeadingEl.innerText = "Computer Won! 🤖";
        resultMessageEl.innerText = `${choices[computerChoice].winMessage} — Better luck next time!`;
    } else {
        resultBannerEl.classList.add("result-draw");
        resultHeadingEl.innerText = "It's a Tie! 🤝";
        resultMessageEl.innerText = `Both chose ${choices[playerChoice].name}. Great minds think alike!`;
    }
}

/**
 * Update scoreboard text content
 */
function updateScoreboard() {
    playerScoreEl.innerText = scores.player;
    tieScoreEl.innerText = scores.ties;
    computerScoreEl.innerText = scores.computer;
}

// 5. MAIN GAME LOGIC

/**
 * Play a single round of Rock Paper Scissors
 */
function playRound(playerChoice) {
    const computerChoice = getComputerChoice();
    const result = determineWinner(playerChoice, computerChoice);

    // Update scores based on result
    if (result === "win") {
        scores.player++;
    } else if (result === "lose") {
        scores.computer++;
    } else {
        scores.ties++;
    }

    // Refresh UI elements
    updateScoreboard();
    updateArena(playerChoice, computerChoice);
    updateResultBanner(result, playerChoice, computerChoice);
}

// 6. RESET GAME

/**
 * Reset all scores and restore arena to initial placeholder state
 */
function resetGame() {
    scores.player = 0;
    scores.ties = 0;
    scores.computer = 0;

    // Reset score numbers in UI
    updateScoreboard();

    // Reset Battle Arena to initial placeholders
    playerDisplayEl.innerHTML = `<i class="fa-solid fa-circle-question placeholder-icon"></i>`;
    playerDisplayEl.className = "choice-circle";
    playerChoiceNameEl.innerText = "Waiting...";

    computerDisplayEl.innerHTML = `<i class="fa-solid fa-circle-question placeholder-icon"></i>`;
    computerDisplayEl.className = "choice-circle computer-circle";
    computerChoiceNameEl.innerText = "Waiting...";

    // Reset Result Banner
    resultBannerEl.className = "result-banner";
    resultHeadingEl.innerText = "Ready to Play!";
    resultMessageEl.innerText = "Click Rock, Paper, or Scissors below to start.";
}

// 7. EVENT LISTENERS & CONTROLS

// Click listeners for move selection buttons
choiceButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const choice = button.dataset.choice;
        playRound(choice);

        // Quick click animation feedback
        button.classList.add("btn-pressed");
        setTimeout(() => button.classList.remove("btn-pressed"), 150);
    });
});

// Click listener for reset button
resetBtn.addEventListener("click", resetGame);

// Keyboard shortcuts: Press 'R' for Rock, 'P' for Paper, 'S' for Scissors
window.addEventListener("keydown", (event) => {
    // Avoid triggering when user is typing in form inputs (good practice)
    if (event.target.tagName === "INPUT" || event.target.tagName === "TEXTAREA") return;

    const key = event.key.toLowerCase();
    if (key === "r") {
        playRound("rock");
        animateButtonPress("rock");
    } else if (key === "p") {
        playRound("paper");
        animateButtonPress("paper");
    } else if (key === "s") {
        playRound("scissors");
        animateButtonPress("scissors");
    }
});

/**
 * Helper to visually trigger button press effect on keyboard press
 */
function animateButtonPress(choice) {
    const btn = document.querySelector(`.choice-btn[data-choice="${choice}"]`);
    if (btn) {
        btn.classList.add("btn-pressed");
        setTimeout(() => btn.classList.remove("btn-pressed"), 150);
    }
}

// 8. THEME TOGGLE (LIGHT / DARK MODE)
const themeToggleBtn = document.getElementById("theme-toggle");
const themeIcon = themeToggleBtn.querySelector("i");

/**
 * Apply theme to document and update toggle icon & ARIA attributes
 */
function applyTheme(isDark) {
    if (isDark) {
        document.body.classList.add("dark-mode");
        themeIcon.className = "fa-solid fa-sun";
        themeToggleBtn.setAttribute("aria-label", "Switch to light mode");
        themeToggleBtn.setAttribute("title", "Switch to light mode");
    } else {
        document.body.classList.remove("dark-mode");
        themeIcon.className = "fa-solid fa-moon";
        themeToggleBtn.setAttribute("aria-label", "Switch to dark mode");
        themeToggleBtn.setAttribute("title", "Switch to dark mode");
    }
}

// Check saved preference in localStorage or fall back to system dark mode preference
const savedTheme = localStorage.getItem("rps-theme");
const prefersDarkMode = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
const initialDark = savedTheme === "dark" || (!savedTheme && prefersDarkMode);
applyTheme(initialDark);

// Toggle theme on button click
themeToggleBtn.addEventListener("click", () => {
    const isCurrentlyDark = document.body.classList.contains("dark-mode");
    const nextIsDark = !isCurrentlyDark;
    applyTheme(nextIsDark);
    localStorage.setItem("rps-theme", nextIsDark ? "dark" : "light");
});

