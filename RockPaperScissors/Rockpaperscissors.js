let userScore = 0;
let compScore = 0;
let msg= document.querySelector("#msg");
const userscorep=document.querySelector("#user-score");
const compscorep=document.querySelector("#comp-score");

const choices = document.querySelectorAll(".choice");

const showwinner = (userwin, userchoice, compcho)=> {
  if (userwin) {
    userScore++;
    userscorep.innerText=userScore;
    console.log("You Win!!!");
    msg.innerText  = `You Win!!! Your ${userchoice} beats ${compcho}`;
  } else {
     compScore++;
    compscorep.innerText=compScore;
    console.log("You Lose!!!");
     msg.innerText  = `You Lost!!! Your ${userchoice} beats ${compcho}`;
  }
};

const drawgame = () => {
  console.log("The Game is Draw");
   msg.innerText  = "Game is Draw!!!";
};

const compchoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randidx = Math.floor(Math.random() * 3);
  return options[randidx];
};

const playgame = (userchoice) => {
  console.log("User choice is = ", userchoice);
  const compcho = compchoice();
  console.log("Comp choice is = ", compcho);

  if (userchoice === compcho) {
    drawgame();
  } else {
    let userwin = true;
    if (userchoice === "rock") {
      userwin = compcho === "paper" ? false : true;
    } else if (userchoice === "paper") {
      userwin = compcho === "scissors" ? false : true;
    } else {
      userwin = compcho === "rock" ? false : true;
    }
    showwinner(userwin , userchoice, compcho);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", (e) => {
    const userchoice = choice.getAttribute("id");
    playgame(userchoice);
  });
});


