const game = document.getElementById("game");
const nextDisplay = document.getElementById("next");
const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");
const message = document.getElementById("message");
const restartButton = document.getElementById("restart");

let nextNumber = 1;
let score = 0;
let seconds = 0;
let timerInterval = null;

function startGame() {
    clearInterval(timerInterval);

    nextNumber = 1;
    score = 0;
    seconds = 0;

    nextDisplay.textContent = nextNumber;
    scoreDisplay.textContent = score;
    timerDisplay.textContent = seconds;
    message.textContent = "";
    game.innerHTML = "";

    const numbers = Array.from({ length: 100 }, (_, index) => index + 1);

    // Fisher-Yates shuffle for a properly randomized grid.
    for (let i = numbers.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
    }

    numbers.forEach((number) => {
        const tile = document.createElement("button");
        tile.type = "button";
        tile.className = "number";
        tile.textContent = number;
        tile.setAttribute("aria-label", `Number ${number}`);

        tile.addEventListener("click", () => {
            if (number !== nextNumber) {
                message.textContent = `Wrong number! Find ${nextNumber}.`;
                return;
            }

            tile.classList.add("done");
            tile.disabled = true;
            nextNumber += 1;
            score += 1;

            nextDisplay.textContent = nextNumber <= 100 ? nextNumber : "Done";
            scoreDisplay.textContent = score;
            message.textContent = "";

            if (score === 100) {
                clearInterval(timerInterval);
                message.textContent = `🏆 Congratulations! You won in ${seconds} seconds!`;
            }
        });

        game.appendChild(tile);
    });

    timerInterval = setInterval(() => {
        seconds += 1;
        timerDisplay.textContent = seconds;
    }, 1000);
}

restartButton.addEventListener("click", startGame);
startGame();
