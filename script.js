const words = [
  "olma",
  "kitob",
  "daraxt",
  "qush",
  "suv",
  "osmon",
  "devor",
  "kompyuter",
  "telefon",
  "poyezd",
  "yol",
  "quyon",
  "telegram",
  "twitter",
  "instagram",
  "najot",
  "talim",
  "notebook",
  "mashina",
  "music",
  "bmw",
  "iphone",
  "honor",
  "redmi",
  "bosh",
  "samsung",
];
let currentWord = "";
let timer = 6;
let score = 0;
let interval;
let highScore = localStorage.getItem("highScore") || 0;

const currentWordDisplay = document.getElementById("currentWord");
const wordInput = document.getElementById("wordInput");
const timerDisplay = document.getElementById("timer");
const scoreDisplay = document.getElementById("score");
const highScoreDisplay = document.getElementById("highScore");
const messageDisplay = document.getElementById("message");
const restartBtn = document.getElementById("restartBtn");

highScoreDisplay.textContent = highScore;

function getRandomWord() {
  return words[Math.floor(Math.random() * words.length)];
}

function setNewWord() {
  currentWord = getRandomWord();
  currentWordDisplay.textContent = currentWord;
  wordInput.value = "";
}

function updateTimer() {
  timer--;
  timerDisplay.textContent = timer;
  if (timer <= 0) {
    endGame();
  }
}

function startGame() {
  score = 0;
  timer = 6;
  wordInput.disabled = false;
  wordInput.focus();
  scoreDisplay.textContent = score;
  messageDisplay.textContent = "";
  setNewWord();
  clearInterval(interval);
  interval = setInterval(updateTimer, 1000);
}

function endGame() {
  clearInterval(interval);
  wordInput.disabled = true;
  messageDisplay.textContent = "O‘yin tugadi!";
  if (score > highScore) {
    localStorage.setItem("highScore", score);
    highScoreDisplay.textContent = score;
    messageDisplay.textContent += "Yangi rekord!";
  }
}

wordInput.addEventListener("input", () => {
  if (wordInput.value.toLowerCase() === currentWord) {
    score++;
    scoreDisplay.textContent = score;
    timer += 2;
    timerDisplay.textContent = timer;
    setNewWord();
  }
});

restartBtn.addEventListener("click", startGame);
