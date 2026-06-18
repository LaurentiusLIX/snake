const GRID_SIZE = 20;
const CELL_SIZE = 20;
const SPEED = 150;

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

canvas.width = GRID_SIZE * CELL_SIZE;
canvas.height = GRID_SIZE * CELL_SIZE;

function drawGrid() {
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

let snake = [];
let direction = { x: 1, y: 0 };
let inputQueue = [];

function initSnake() {
  const center = Math.floor(GRID_SIZE / 2);
  snake = [
    { x: center, y: center },
    { x: center - 1, y: center },
    { x: center - 2, y: center },
  ];
  direction = { x: 1, y: 0 };
  inputQueue = [];
}

function drawSnake() {
  snake.forEach((segment, index) => {
    ctx.fillStyle = index === 0 ? '#4f4' : '#2a2';
    ctx.fillRect(
      segment.x * CELL_SIZE + 1,
      segment.y * CELL_SIZE + 1,
      CELL_SIZE - 2,
      CELL_SIZE - 2
    );
  });
}

let apple = { x: 0, y: 0 };

function spawnApple() {
  const free = [];
  for (let x = 0; x < GRID_SIZE; x++) {
    for (let y = 0; y < GRID_SIZE; y++) {
      if (!snake.some(s => s.x === x && s.y === y)) {
        free.push({ x, y });
      }
    }
  }
  apple = free[Math.floor(Math.random() * free.length)];
}

function drawApple() {
  ctx.fillStyle = '#e33';
  ctx.fillRect(
    apple.x * CELL_SIZE + 1,
    apple.y * CELL_SIZE + 1,
    CELL_SIZE - 2,
    CELL_SIZE - 2
  );
}

document.addEventListener('keydown', (e) => {
  const last = inputQueue.length > 0 ? inputQueue[inputQueue.length - 1] : direction;
  let next = null;
  switch (e.key) {
    case 'ArrowUp':    if (last.y !== 1)  next = { x: 0, y: -1 }; break;
    case 'ArrowDown':  if (last.y !== -1) next = { x: 0, y: 1 };  break;
    case 'ArrowLeft':  if (last.x !== 1)  next = { x: -1, y: 0 }; break;
    case 'ArrowRight': if (last.x !== -1) next = { x: 1, y: 0 };  break;
  }
  if (next && inputQueue.length < 2) inputQueue.push(next);
  e.preventDefault();
});

let score = 0;

function updateScore() {
  document.getElementById('score').textContent = score;
}

function move() {
  if (inputQueue.length > 0) direction = inputQueue.shift();
  const head = {
    x: snake[0].x + direction.x,
    y: snake[0].y + direction.y,
  };

  if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
    return gameOver();
  }

  if (snake.some(s => s.x === head.x && s.y === head.y)) {
    return gameOver();
  }

  snake.unshift(head);

  if (head.x === apple.x && head.y === apple.y) {
    score++;
    updateScore();
    spawnApple();
  } else {
    snake.pop();
  }

  drawGrid();
  drawSnake();
  drawApple();
}

let gameLoop = null;

function startLoop() {
  gameLoop = setInterval(move, SPEED);
}

function getHighscore() {
  return parseInt(localStorage.getItem('snakeHighscore') || '0', 10);
}

function saveHighscore(s) {
  if (s > getHighscore()) {
    localStorage.setItem('snakeHighscore', s);
  }
}

function updateHighscoreDisplay() {
  const hs = getHighscore();
  document.getElementById('highscore').textContent = hs;
}

function gameOver() {
  clearInterval(gameLoop);
  saveHighscore(score);

  document.getElementById('final-score').textContent = score;
  document.getElementById('final-highscore').textContent = getHighscore();
  document.getElementById('game-over').classList.remove('hidden');
}

function restartGame() {
  document.getElementById('game-over').classList.add('hidden');
  initSnake();
  spawnApple();
  score = 0;
  updateScore();
  updateHighscoreDisplay();
  drawGrid();
  drawSnake();
  drawApple();
  startLoop();
}

document.getElementById('restart-btn').addEventListener('click', restartGame);

initSnake();
spawnApple();
score = 0;
updateScore();
updateHighscoreDisplay();
drawGrid();
drawSnake();
drawApple();
startLoop();
