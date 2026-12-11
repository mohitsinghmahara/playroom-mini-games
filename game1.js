console.log('Successfully Entered the game.......');
const [restartRound, restartGame] = document.querySelectorAll('.btn');
const [nwin, ndraw, nloss] = document.querySelectorAll('.resultCount')
const [playerStatus, roundStatus] = document.querySelector('.game-status').children;
const gameBtn = document.querySelector('.button-container');

restartRound.disabled = true;

function clearGame() {

    // resetting the game play buttons.
    for(let btn of gameBtn.children) {
        btn.disabled = false;
        btn.textContent = '';
        btn.classList.remove('rotateBtn', 'zero-color', 'cross-color');
    }

    board = Array(9).fill('');

    filled = currentPlayer = 0;
    restartRound.disabled = true;
    playerStatus.textContent = 'Your turn, Player 1';
}

let board = Array(9).fill('');
let currentPlayer = 0;
const winPattern = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];

let filled = 0;
let wins = 0;
let loss = 0;
let draws = 0;
let round = 1;

restartRound.addEventListener('click', () => {
    clearGame();
    roundStatus.textContent = `Round ${++round}`;
});

restartGame.addEventListener('click', () => {
    clearGame()
    nloss.textContent= ndraw.textContent = nwin.textContent = 0;
    wins = loss = draws = 0;
    roundStatus.textContent = 'Round 1';
    round = 1;
});

function btnAction(btn, index) {
    const symbol = currentPlayer === 0 ? 'O' : 'X';
    const color = currentPlayer === 0 ? 'zero-color' : 'cross-color';

    board[index] = symbol;

    btn.disabled = true;
    btn.textContent = symbol;
    btn.classList.add('rotateBtn', color);
}

gameBtn.addEventListener('click', (event) => {
    const btn = event.target;

    if (btn.tagName !== 'BUTTON') return;
    if (btn.textContent !== '') return;

    restartRound.disabled = false;

    btnAction(btn, Number(btn.id));
    ++filled;
    currentPlayer ^= 1;
    handleResult();
});

function checkResult() {
    for (const [a, b, c] of winPattern) {
        if (
            board[a] !== '' &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {
            return board[a];
        }
    }

    return filled === 9 ? 'draw' : null;
}

function handleResult(){
    let r = checkResult();
    if (!r) {
        playerStatus.textContent = `Your turn, Player ${currentPlayer + 1}`;
        return;
    }

    if (r === 'draw') {
        ndraw.textContent = ++draws;
    }

    else {
        for (let btn of gameBtn.children) {
            btn.disabled = true;
        }

        if (r === 'O') {
            nwin.textContent = ++wins;
        }
        else {
            nloss.textContent = ++loss;
        }   
    }
}