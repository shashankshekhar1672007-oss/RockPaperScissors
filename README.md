# 🪨 Rock Paper Scissors

A clean, modern, and interactive **Rock Paper Scissors** web game built with pure **HTML5**, **CSS3**, and vanilla **JavaScript**. Perfect for beginners looking to learn core web development concepts like DOM manipulation, state handling, and responsive layout design.

---

## ✨ Features

- **🎯 Interactive Gameplay**: Play Rock, Paper, or Scissors against a randomized computer opponent.
- **📊 Live Scoreboard**: Tracks Player Wins, Computer Wins, and Ties in real-time.
- **⚔️ Battle Arena**: Visual showdown displaying your move versus the computer's move with smooth pop animations.
- **📣 Result Announcements**: Color-coded feedback banners explaining each round's outcome (e.g., *"Rock crushes Scissors — You Won!"*).
- **⌨️ Keyboard Shortcuts**: Play hands-on using keyboard shortcuts:
  - <kbd>R</kbd> for Rock
  - <kbd>P</kbd> for Paper
  - <kbd>S</kbd> for Scissors
- **🔄 Reset Function**: One-click reset button to start fresh with zeroed scores.
- **🌙 Dark / Light Mode Toggle**: Seamless theme switching with saved preference via `localStorage` and system preference detection (`prefers-color-scheme`).
- **📱 Fully Responsive**: Designed with modern CSS Flexbox and Grid to look great on desktop, tablet, and mobile screens.

---

## 🚀 How to Run the Project

1. Clone or download this repository:
   ```bash
   git clone https://github.com/shashankshekhar1672007-oss/RockPaperScissors.git
   cd RockPaperScissors
   ```
2. Open `index.html` in your favorite web browser (double-click `index.html` or use VS Code Live Server).
3. Choose your weapon and enjoy!

---

## 🎮 Game Rules

| Choice | Beats | Loses To |
| :--- | :--- | :--- |
| **🪨 Rock** | Scissors (*Rock crushes Scissors*) | Paper (*Paper covers Rock*) |
| **📄 Paper** | Rock (*Paper covers Rock*) | Scissors (*Scissors cuts Paper*) |
| **✂️ Scissors** | Paper (*Scissors cuts Paper*) | Rock (*Rock crushes Scissors*) |

If both player and computer make the same selection, the round ends in a **Tie**.

---

## 📂 Project Structure

```text
RockPaperScissors/
│
├── index.html     # Semantic HTML5 layout with accessible buttons & battle arena
├── style.css      # Modern CSS with variables, flexbox, animations & mobile responsiveness
├── script.js     # Clean, well-commented vanilla JavaScript logic
└── README.md      # Project documentation
```

---

## 💡 What You Learn from this Project

This project covers essential beginner and intermediate frontend concepts:
- **DOM Selection & Manipulation**: Using `document.getElementById`, `document.querySelectorAll`, `innerText`, and `classList`.
- **Event Listeners**: Handling `click` events on dynamic elements and `keydown` keyboard navigation.
- **Lookup Tables (Objects as Dictionaries)**: Using JavaScript objects to store move attributes (`name`, `icon`, `beats`, `winMessage`) rather than messy chained `if/else` statements.
- **CSS Custom Properties**: Defining reusable color tokens, shadows, and transition curves with `:root`.
- **Responsive Web Design**: Writing mobile-first CSS with media queries.
