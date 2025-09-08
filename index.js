const board = document.getElementById("game_board");
const context = board.getContext("2d");
const scoreElement = document.getElementById("score_card");
const restart = document.getElementById("restart_button");
const gameOverElement = document.getElementById("game_over");

restart.addEventListener("click", restartGame);
document.addEventListener("keydown", changeDirection);
const gridSize = 20;
const boardSize = board.width/gridSize;
let snake = [{x: 10, y: 10}];
let food = {};
let direction = "right";
let score = 0;
let gameOver = false;
let interval;
let changingDirection = false;
document.getElementById("up").addEventListener("click", () => handleTouch("up"));
document.getElementById("down").addEventListener("click", () => handleTouch("down"));
document.getElementById("left").addEventListener("click", () => handleTouch("left"));
document.getElementById("right").addEventListener("click", () => handleTouch("right"));

function main() {
    if (gameOver) {
        gameOverElement.style.display = "block";
        clearInterval(interval);
        return; 
    }
    changingDirection = false;
    clearCanvas();
    drawSnake();
    drawFood();
    moveSnake();
}

function startGame() {
    gameOver = false;
    generateFood();
    interval = setInterval(main, 150);
}

function restartGame() {
    gameOver = false;
    gameOverElement.style.display = "none";
    snake = [{x: 10, y: 10}];
    score = 0;
    scoreElement.textContent = score;
    direction = "right";
    clearInterval(interval);
    startGame();
}

function clearCanvas() {
    context.fillStyle = "black";
    context.fillRect(0, 0, board.width, board.height);
}

function generateFood(){
    let foodx,foody;
    while(true){
        foodx = Math.floor(Math.random() * boardSize);
        foody = Math.floor(Math.random() * boardSize);
        if(!snake.some(segment => segment.x === foodx && segment.y === foody)){
            break;
        }
    }
    food = {x: foodx, y: foody};
}

function drawFood() {
    context.fillStyle = "#f00";
    context.strokeStyle = "#500";
    context.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);
    context.strokeRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);
}

function drawSnake() {
    snake.forEach((segment,index) => {
        context.fillStyle = index === 0 ? "#0f0" : "#0a0";
        context.strokeStyle = "#000";
        context.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize, gridSize);
        context.strokeRect(segment.x * gridSize, segment.y * gridSize, gridSize, gridSize);
    })
}

function moveSnake() {
    const head = {x: snake[0].x, y: snake[0].y};
    switch(direction){
        case "up":
            head.y--;
            break;
        case "down":
            head.y++;
            break;
        case "left":
            head.x--;
            break;
        case "right":
            head.x++;
            break
    }
    snake.unshift(head);
    if (hasEatenFood()) {
        score += 10;
        scoreElement.textContent = score;
        generateFood();
    } else {
        snake.pop();
    }
    checkCollision();
}

function hasEatenFood() {
    return snake[0].x === food.x && snake[0].y === food.y;
}

function checkCollision() {
    const head = snake[0];
    if (head.x < 0 || head.x >= boardSize || head.y < 0 || head.y >= boardSize){
        gameOver = true;
    }
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            gameOver = true;
            break;
        }
    }
}

function changeDirection(event) {
    if (changingDirection) return;
    changingDirection = true;
    const keyPressed = event.key;
    const goingUp = direction === "up";
    const goingDown = direction === "down";
    const goingLeft = direction === "left";
    const goingRight = direction === "right";
    if ((keyPressed === "ArrowUp" || keyPressed.toLowerCase() === "w") && !goingDown) {
        direction = "up";
    }
    else if ((keyPressed === "ArrowDown" || keyPressed.toLowerCase() === "s") && !goingUp) {
        direction = "down";
    }
    else if ((keyPressed === "ArrowLeft" || keyPressed.toLowerCase() === "a") && !goingRight) {
        direction = "left";
    }
    else if ((keyPressed === "ArrowRight" || keyPressed.toLowerCase() === "d") && !goingLeft) {
        direction = "right";
    }
}

function handleTouch(newDirection) {
    if (changingDirection) return;
    changingDirection = true;
    const goingUp = direction === "up";
    const goingDown = direction === "down";
    const goingLeft = direction === "left";
    const goingRight = direction === "right";
    if (newDirection === "up" && !goingDown) {
        direction = "up";
    }
    else if (newDirection === "down" && !goingUp) {
        direction = "down";
    }
    else if (newDirection === "left" && !goingRight) {
        direction = "left";
    }
    else if (newDirection === "right" && !goingLeft) {
        direction = "right";
    }
}
startGame();