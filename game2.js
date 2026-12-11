console.log('Game uploaded successfully.....')

const choices = document.querySelectorAll('.choice-btn');
const resetBtn = document.querySelector('.reset-btn');
const nextRound = document.querySelector('.next-btn');
const [userScore, computerScore] = document.querySelectorAll('.count');
const displayResult = document.querySelector('.display-result');
const display = document.querySelector('.display');

const option = ['Rock', 'Paper', 'Scissors'];
let userChoice = null;
let computerChoice = null
let uwin = 0;
let computerwin = 0;

nextRound.disabled = true;

function clearRound() {
    displayResult.textContent = '';
    display.innerHTML = '';
    nextRound.disabled = true;

    choices.forEach((btn) => {
        btn.disabled = false;
        btn.classList.remove('selected');
        const img = btn.querySelector('img');
        img.src = img.src.replace('-recolored', '');
    });

    userChoice = null;
    computerChoice = null;
}

choices.forEach((btn) => {
    btn.addEventListener('click', () => btnAction(btn));
});

function btnAction(btn) {
    userChoice = btn.textContent.trim();
    btn.classList.add('selected');
    
    const img = btn.querySelector('img');
    const originalSrc = img.getAttribute('src');
    img.src = originalSrc.replace('.png', '-recolored.png');

    choices.forEach((btn) => btn.disabled = true);   
    play();
    nextRound.disabled = false;
    display.innerHTML = ` <div class="choice">
            <img class="big-image user" src="${originalSrc}" alt="">
            <p class = "small-text">YOUR PICK</p>
            <p>${userChoice}</p>
    </div> 
    <h3>V/S</h3>
    <div class="choice">
            <img class = "big-image computer" src="images/${computerChoice}.png">
            <p class = "small-text">COMPUTER PICK</p>
            <p>${computerChoice}</p>
    </div> `
}

resetBtn.addEventListener('click', () => {
    clearRound();
    uwin = 0;
    computerwin = 0;
    userScore.textContent = '00';
    computerScore.textContent = '00';
});

nextRound.addEventListener('click', clearRound);

function play() {
    computerChoice = option[Math.floor(Math.random() * option.length)];
    const r = checkWinner(computerChoice)
    if (r === 'tie') {
        displayResult.innerText = 'Match tied.';
    }
    else if(r === 'computer') {
        displayResult.innerText = 'You are defeated.';
        computerScore.textContent = String(++computerwin).padStart(2, '0');
    }
    else {
        displayResult.innerText = 'You crushed it.';   
        userScore.textContent = String(++uwin).padStart(2, '0');
    }
}

function checkWinner(computerChoice) {
    if (userChoice === computerChoice) {
        return 'tie';
    }

    if (
        (userChoice === 'Paper' && computerChoice === 'Scissors') ||
        (userChoice === 'Scissors'  && computerChoice === 'Rock' ) ||
        (userChoice === 'Rock' && computerChoice === 'Paper')
    ) {
        return 'computer';
    }

    return 'user';
}


