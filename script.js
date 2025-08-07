const board = document.getElementById('game-board');
const statusDiv = document.getElementById('status');
const resetBtn = document.getElementById('reset');
const modeRadios = document.getElementsByName('mode');

let cells, gameState, xTurn, gameActive, vsComputer;

// All winning combinations
const wins = [
  [0,1,2],[3,4,5],[6,7,8], // Rows
  [0,3,6],[1,4,7],[2,5,8], // Columns
  [0,4,8],[2,4,6]          // Diagonals
];

function init() {
  board.innerHTML = '';
  gameState = Array(9).fill('');
  xTurn = true;
  gameActive = true;
  cells = [];
  vsComputer = document.querySelector('input[name=mode]:checked').value === 'computer';
  statusDiv.textContent = "Player X's turn";
  for (let i = 0; i < 9; i++) {
    let cell = document.createElement('div');
    cell.classList.add('cell');
    cell.dataset.idx = i;
    cell.addEventListener('click', handleCellClick);
    board.appendChild(cell);
    cells.push(cell);
  }
}

function handleCellClick(e) {
  const idx = +e.target.dataset.idx;
  if (!gameActive || gameState[idx]) return;
  makeMove(idx, xTurn ? 'X' : 'O');
  if (!gameActive) return;
  if (vsComputer && !xTurn && gameActive) {
    setTimeout(computerMove, 350);
  }
}

function makeMove(idx, player) {
  if (!gameActive || gameState[idx]) return;
  gameState[idx] = player;
  cells[idx].textContent = player;
  const winLine = checkWin(player);
  if (winLine) {
    winLine.forEach(i => cells[i].classList.add('winner'));
    statusDiv.textContent = `Player ${player} wins!`;
    gameActive = false;
    return;
  }
  if (gameState.every(v => v)) {
    statusDiv.textContent = "It's a Tie!";
    gameActive = false;
    return;
  }
  xTurn = !xTurn;
  statusDiv.textContent = vsComputer && !xTurn ? "Computer's turn" : `Player ${xTurn ? 'X' : 'O'}'s turn`;
}

function checkWin(player) {
  for (const line of wins) {
    if (line.every(i => gameState[i] === player)) return line;
  }
  return null;
}

function computerMove() {
  if (!gameActive) return;
  // Simple AI: pick random empty cell
  const empty = gameState.map((v,i) => !v ? i : null).filter(v => v !== null);
  if (empty.length === 0) return;
  // Optional: improve AI to block or win
  const idx = empty[Math.floor(Math.random() * empty.length)];
  makeMove(idx, 'O');
}

resetBtn.addEventListener('click', init);
modeRadios.forEach(r => r.addEventListener('change', init));

// Initial load
init();
