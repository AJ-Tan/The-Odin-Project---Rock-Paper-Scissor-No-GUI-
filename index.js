let humanScore = 0;
let computerScore = 0;
let drawScore = 0;

const getComputerChoice = () => {
  const computerMove = ['rock','paper','scissor'][Math.floor(Math.random() * 3)];
  const moveIcon = {rock: '&#9994;', paper: '&#128400;', scissor:'&#9996;'};
  return [computerMove, moveIcon[computerMove]];
}

const playRound = (humanChoice, computerChoice) => {
  const winCondition = {rock: 'paper', scissor: 'rock', paper: 'scissor'};
  let roundText = '';
  if(humanChoice === computerChoice) {
    drawScore++;
    roundText = "IT'S A DRAW!"
  } else if(humanChoice === winCondition[computerChoice]) {
    humanScore++;
    roundText = "YOU WIN!"
  } else {
    computerScore++;
    roundText = "YOU LOSE!"
  }

  updateScore();

  return roundText;
}

const updateScore = () => {
  const scorePlayerEl = document.getElementById('score-player');
  const scoreComputerEl = document.getElementById('score-computer');
  const scoreDrawEl = document.getElementById('score-draw');

  scorePlayerEl.textContent = humanScore;
  scoreComputerEl.textContent = computerScore;
  scoreDrawEl.textContent = drawScore;
}

window.addEventListener('load', function() {
  const btnRPS = document.querySelectorAll('.btn-rps');

  btnRPS.forEach(btn => {
    btn.style.cssText = 'transition: transform 0.5s ease-in-out;';
    btn.addEventListener('click', e => {
      const isNewGame = e.currentTarget.parentNode.parentNode.getAttribute('aria-selected') === 'false';
      
      if(isNewGame) {
        e.currentTarget.setAttribute('aria-selected', true);
        e.currentTarget.parentNode.parentNode.setAttribute('aria-selected', true);
        const playerMove = e.currentTarget.dataset['playerMove'];
        const computerMoveEl = this.document.getElementById('computer-move');

        let cdInteger = 2;
        const cdInterval = this.setInterval(() => {
          computerMoveEl.textContent = cdInteger;
          cdInteger--;

          if(cdInteger === -1) {
            this.clearInterval(cdInterval)
            const [computerMove, moveIcon] = getComputerChoice();
            computerMoveEl.innerHTML = moveIcon;
            computerMoveEl.classList.add(`icon-${computerMove}`);

            const initiateRound = playRound(playerMove, computerMove);
            const resultTextEl = document.querySelector('.result-text');
            resultTextEl.textContent = initiateRound;

          };
        }, 1000)
      } 
    })
  })
});

const btnPlayAgainEl = document.querySelector('.btn-play-again');

btnPlayAgainEl.addEventListener('click', () => {
  const getAriaSelected = document.querySelectorAll('[aria-selected="true"]');
  const computerMoveEl = document.getElementById('computer-move');

  computerMoveEl.textContent = 3;
  computerMoveEl.classList.remove('icon-rock');
  computerMoveEl.classList.remove('icon-paper');
  computerMoveEl.classList.remove('icon-scissor');

  getAriaSelected.forEach(elem => {
    elem.setAttribute('aria-selected', 'false');
  })
})