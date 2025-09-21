function resetScore() {
  scorePlay.Wins = 0;
  scorePlay.Loses = 0;
  scorePlay.Ties = 0;

  localStorage.removeItem("scorePlay");

  alert("Score Reseted With Sucess!");
}

let scorePlay = JSON.parse(localStorage.getItem("scorePlay")) || {
  Wins: 0,
  Loses: 0,
  Ties: 0,
};

function playGame(playerMove) {
  const resPicked = document.querySelector(".res-picked");
  const res = document.querySelector(".res");
  const resStore = document.querySelector(".res-store");
  const computerMove = pickComputerMove();

  let result = "";

  if (playerMove === "scissors") {
    if (computerMove === "rock") {
      result = "You lose.";
      scorePlay.Loses++;
    } else if (computerMove === "paper") {
      result = "You win.";
      scorePlay.Wins++;
    } else if (computerMove === "scissors") {
      result = "Tie";
      scorePlay.Ties++;
    }
  } else if (playerMove === "paper") {
    if (computerMove === "scissors") {
      result = "You lose.";
      scorePlay.Loses++;
    } else if (computerMove === "rock") {
      result = "You win.";
      scorePlay.Wins++;
    } else if (computerMove === "paper") {
      result = "Tie";
      scorePlay.Ties++;
    }
  } else if (playerMove === "rock") {
    if (computerMove === "paper") {
      result = "You lose.";
      scorePlay.Loses++;
    } else if (computerMove === "scissors") {
      result = "You win.";
      scorePlay.Wins++;
    } else if (computerMove === "rock") {
      result = "Tie";
      scorePlay.Ties++;
    }
  }

  localStorage.setItem("scorePlay", JSON.stringify(scorePlay));

  res.innerHTML = `${result}`;

  resStore.innerHTML = `Wins: ${scorePlay.Wins} - Loses: ${scorePlay.Loses} - Ties: ${scorePlay.Ties}`;

  resPicked.innerHTML = `
        You
        <img class="move-icon" src="img-game/${playerMove}-emoji.png" alt="">
        Computer
        <img class="move-icon" src="img-game/${computerMove}-emoji.png" alt="">
        `;
}

function pickComputerMove() {
  const randomNumber = Math.random();

  let ComputerMove = "";

  if (randomNumber >= 0 && randomNumber < 1 / 3) {
    ComputerMove = "rock";
  } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
    ComputerMove = "paper";
  } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
    ComputerMove = "scissors";
  }

  return ComputerMove;
}
