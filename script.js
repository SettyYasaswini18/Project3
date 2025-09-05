const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('statusText');
const messageBox = document.getElementById('message');
const starsContainer = document.querySelector('.stars-container');
const intro = document.getElementById('intro');
const gameBoard = document.getElementById('gameBoard');
const gameTitle = document.getElementById('gameTitle');
const info = document.querySelector('.info');

let currentPlayer = 'X';
let board = Array(9).fill('');

const winningCombos = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

// Show game after intro
setTimeout(() => {
  intro.style.display = 'none';
  gameBoard.classList.remove('hidden');
  gameTitle.classList.remove('hidden');
  info.classList.remove('hidden');
}, 2500);

// Game logic
cells.forEach(cell => cell.addEventListener('click', handleClick));

function handleClick(e) {
  const index = e.target.dataset.index;
  if(board[index] !== '') return;

  board[index] = currentPlayer;
  e.target.classList.add(currentPlayer.toLowerCase());
  e.target.textContent = currentPlayer;

  if(checkWin()) {
    showMessage(`Player ${currentPlayer} Wins!`);
    disableBoard();
    return;
  }

  if(board.every(cell => cell !== '')) {
    showMessage("It's a Tie!");
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function checkWin() {
  return winningCombos.some(combo => {
    return combo.every(index => board[index] === currentPlayer);
  });
}

function disableBoard() {
  cells.forEach(cell => cell.removeEventListener('click', handleClick));
}

function restartGame() {
  board.fill('');
  currentPlayer = 'X';
  cells.forEach(cell => {
    cell.textContent = '';
    cell.classList.remove('x', 'o');
    cell.addEventListener('click', handleClick);
  });
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function showMessage(msg) {
  messageBox.textContent = msg;
  messageBox.classList.add('show');
  setTimeout(() => {
    messageBox.classList.remove('show');
  }, 2500);
}

// Floating glowing stars
function createStars() {
  const colors = ['#ffe4e1', '#fff5e6', '#faf0e6', '#fff0f5'];
  for(let i=0; i<15; i++){
    const star = document.createElement('div');
    star.classList.add('star');

    const size = 80 + Math.random()*80; // 1–2 inches
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    star.style.background = colors[Math.floor(Math.random()*colors.length)];
    star.style.left = Math.random()*100 + 'vw';
    star.style.animationDuration = 10 + Math.random()*10 + 's';
    star.style.animationDelay = Math.random()*5 + 's';

    starsContainer.appendChild(star);
  }
}

createStars();
