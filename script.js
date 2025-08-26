const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let gridSize = 20;
let tileCount = 20;

canvas.width = window.innerWidth > 600 ? 400 : window.innerWidth - 20;
canvas.height = canvas.width;

tileCount = Math.floor(canvas.width / gridSize);

let snake = [{x: 10, y: 10}];
let velocity = {x: 0, y: 0};
let food = {x: 5, y: 5};
let score = 0;
let targetScore = Math.floor(Math.random() * 21) + 30;
let gameInterval;
let speed = 200; // ms
let timeLeft = 300; // seconds

document.getElementById("target").textContent = targetScore;

function drawGame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw snake 🐍
    snake.forEach((segment) => {
        ctx.font = `${gridSize}px Arial`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("🐍", segment.x * gridSize + gridSize/2, segment.y * gridSize + gridSize/2);
    });

    // Draw food 🍒
    ctx.font = `${gridSize}px Arial`;
    ctx.fillText("🍒", food.x * gridSize + gridSize/2, food.y * gridSize + gridSize/2);

    moveSnake();
}

function moveSnake() {
    const head = {x: snake[0].x + velocity.x, y: snake[0].y + velocity.y};

    if (head.x === food.x && head.y === food.y) {
        snake.unshift(head);
        score++;
        document.getElementById("score").textContent = score;
        placeFood();
    } else {
        snake.pop();
        snake.unshift(head);
    }

    // Wall collision
    if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount || checkCollision()) {
        endGame();
    }
}

function checkCollision() {
    return snake.slice(1).some(seg => seg.x === snake[0].x && seg.y === snake[0].y);
}

function placeFood() {
    food.x = Math.floor(Math.random() * tileCount);
    food.y = Math.floor(Math.random() * tileCount);
}

function startGame() {
    gameInterval = setInterval(drawGame, speed);
    startTimer();
}

function startTimer() {
    const timerElem = document.getElementById("timer");
    const countdown = setInterval(() => {
        if (timeLeft <= 0) {
            clearInterval(countdown);
            endGame();
        }
        let min = Math.floor(timeLeft / 60);
        let sec = timeLeft % 60;
        timerElem.textContent = `${min}:${sec.toString().padStart(2, '0')}`;
        timeLeft--;
    }, 1000);
}

function endGame() {
    clearInterval(gameInterval);
    document.getElementById("finalScoreText").textContent =
        score >= targetScore ? `You Win! 🎉 Score: ${score}` : `You Lose 😢 Score: ${score}`;
    document.getElementById("overlay").classList.remove("hidden");
}

document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && velocity.y !== 1) velocity = {x: 0, y: -1};
    if (e.key === "ArrowDown" && velocity.y !== -1) velocity = {x: 0, y: 1};
    if (e.key === "ArrowLeft" && velocity.x !== 1) velocity = {x: -1, y: 0};
    if (e.key === "ArrowRight" && velocity.x !== -1) velocity = {x: 1, y: 0};

    if (e.key.toLowerCase() === "r") restartGame();
    if (e.key.toLowerCase() === "q") quitGame();
});

// Mobile swipe controls
let touchStartX, touchStartY;
canvas.addEventListener("touchstart", e => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
});
canvas.addEventListener("touchmove", e => {
    if (!touchStartX || !touchStartY) return;
    let dx = e.touches[0].clientX - touchStartX;
    let dy = e.touches[0].clientY - touchStartY;
    if (Math.abs(dx) > Math.abs(dy)) {
        if (dx > 0 && velocity.x !== -1) velocity = {x: 1, y: 0};
        else if (dx < 0 && velocity.x !== 1) velocity = {x: -1, y: 0};
    } else {
        if (dy > 0 && velocity.y !== -1) velocity = {x: 0, y: 1};
        else if (dy < 0 && velocity.y !== 1) velocity = {x: 0, y: -1};
    }
    touchStartX = null;
    touchStartY = null;
});

function restartGame() {
    snake = [{x: 10, y: 10}];
    velocity = {x: 0, y: 0};
    score = 0;
    document.getElementById("score").textContent = score;
    targetScore = Math.floor(Math.random() * 21) + 30;
    document.getElementById("target").textContent = targetScore;
    timeLeft = 300;
    document.getElementById("overlay").classList.add("hidden");
    startGame();
}

function quitGame() {
    document.getElementById("overlay").innerHTML = "<h1>Thanks for Playing! 👋</h1>";
}

startGame();
