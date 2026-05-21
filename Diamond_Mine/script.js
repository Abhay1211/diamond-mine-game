const grid = document.getElementById("grid");
const diamondCountText = document.getElementById("diamondCount");
const restartBtn = document.getElementById("restartBtn");

const GRID_SIZE = 25;
const difficultySelect = document.getElementById("difficulty");

let bombPositions = [];
let diamondsFound = 0;
let gameOver = false;

function generateBombs() {
  bombPositions = [];

  const bombCount = Number(difficultySelect.value);

  while (bombPositions.length < bombCount) {
    const randomIndex = Math.floor(Math.random() * GRID_SIZE);

    if (!bombPositions.includes(randomIndex)) {
      bombPositions.push(randomIndex);
    }
  }
}

function createBoard() {
  grid.innerHTML = "";

  for (let i = 0; i < GRID_SIZE; i++) {
    const tile = document.createElement("button");

    tile.classList.add("tile");

    tile.addEventListener("click", () => handleTileClick(tile, i));

    grid.appendChild(tile);
  }
}

function handleTileClick(tile, index) {
  if (gameOver) return;

  if (bombPositions.includes(index)) {
    tile.textContent = "💣";
    tile.classList.add("bomb");

    revealBombs();

    alert("Game Over!");

    gameOver = true;

    return;
  }

  tile.textContent = "💎";
  tile.classList.add("diamond");

  diamondsFound++;

  diamondCountText.textContent = diamondsFound;

  tile.disabled = true;
}

function revealBombs() {
  const tiles = document.querySelectorAll(".tile");

  bombPositions.forEach(position => {
    tiles[position].textContent = "💣";
    tiles[position].classList.add("bomb");
  });
}

function startGame() {
  diamondsFound = 0;
  gameOver = false;

  diamondCountText.textContent = 0;

  generateBombs();
  createBoard();
}

restartBtn.addEventListener("click", startGame);

startGame();