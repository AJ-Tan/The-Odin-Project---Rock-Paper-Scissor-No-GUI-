let humanScore = 0;
let computerScore = 0;
let drawScore = 0;

const getComputerChoice = () => {
  return ['rock','paper','scissor'][Math.floor(Math.random() * 3)];
}

const getHumanChoice = () => {
  return prompt(`Human: ${humanScore}  Computer: ${computerScore}  Draw: ${drawScore}` + '\nRock, Paper, Scissor:').toLowerCase();
}

const playRound = (humanChoice, computerChoice) => {
  const winCondition = {rock: 'paper', scissor: 'rock', paper: 'scissor'};

  console.log(`Human choice: ${humanChoice}  Computer choice: ${computerChoice}`);

  if(humanChoice === computerChoice) {
    drawScore++;
    console.log("draw!");
  } else if(humanChoice === winCondition[computerChoice]) {
    humanScore++; 
    console.log("human score!");
  } else {
    computerScore++;
    console.log("computer score!");
  }
}

const decideWinner = () => {
  let outputText = null;
  if(humanScore > computerScore) {
    outputText = "Congratulations! You Wins!";
  } else if (humanScore < computerScore) {
    outputText = "Better Luck Next Time! Computer Wins!"
  } else {
    outputText = "It's a Draw!"
  }

  outputText = outputText + `\nHuman: ${humanScore}  Computer: ${computerScore}  Draw: ${drawScore}`;

  console.log(outputText);
  return outputText;
}

let i = 0;
while(i < 5) {
  playRound(getHumanChoice(), getComputerChoice());
  i++;
}

alert(decideWinner());