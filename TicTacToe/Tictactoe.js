let boxes = document.querySelectorAll(".box");
let resetbutton = document.querySelector("#resetbutton");
let msgContainer= document.querySelector(".msg-container");
let msg= document.querySelector("#msg");
let trueX = true;
const winpattern = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [3, 4, 5],
  [6, 7, 8],
];
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("Box Was Clicked");
    if (trueX == true) {
      box.innerText = "X";
      trueX = false;
    } else {
      box.innerText = "O";
      trueX = true;
    }
    box.disabled = true;

    CheckWinner();
  });
});
const resetgame= () => {
    trueX = true;
    enablebtns();
    msgContainer.classList.add("hide");
}

const disablebtns=()=>{
    for(box of boxes){
        box.disabled = true;
    }
}
const enablebtns=()=>{
    for(box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}
const showWinner = (winner) => {
    msg.innerText=(`Congratulations, Winner is ${winner}`);
    msgContainer.classList.remove("hide");
    disablebtns();
}
const CheckWinner = () => {
  for (let pattern of winpattern) {
    let pos1val = boxes[pattern[0]].innerHTML;
    let pos2val = boxes[pattern[1]].innerHTML;
    let pos3val = boxes[pattern[2]].innerHTML;
  if (pos1val != "" && pos2val != "" && pos3val != ""){
    if(pos1val==pos2val && pos2val==pos3val){
        console.log("Winner", pos1val);
        showWinner(pos1val);
    }
  }
}}
resetbutton.addEventListener("click", resetgame)
