let buttons = document.querySelectorAll(".icon");
let rock = buttons[0];
let paper = buttons[1];
let scissors = buttons[2];

let scores = document.querySelectorAll(".score");
let results = document.querySelectorAll(".result p");
let result = results[1];
// let compSelect = document.querySelector(".compSelect")
let choices = ["Rock", "Paper", "Scissors"];
let compChoice;
let playerChoice;
let winCount=0, loseCount=0;

const draw= ()=>{
    result.innerText = "Draw !!!";
    result.style.color = "#222222";
}
const playerWin=()=>{
    winCount++;
    scores[0].innerText="Your Score : "+ winCount;
}
const compWin=()=>{
    loseCount++;
    scores[1].innerText="Computer's Score : "+ loseCount;
}

const showWinner=(win)=>{
    if(win){
        result.innerText = "You Won!!!";
        result.style.color = "rgb(6, 165, 40)";
        playerWin();
    }
    else{
        result.innerText = "You Lose!!!";
        result.style.color = "red";
        compWin();
    }
}
const playGame = (playerChoice)=>{
    let win=true, flag=false;
    compChoice = choices[Math.floor(Math.random()*3)];
    results[0].innerText = "Computer Selected : " + compChoice;
    if(playerChoice===compChoice){
        draw();
        flag=true;
    }
    else if(playerChoice==="Rock") win = compChoice==="Paper" ? false: true;
    else if(playerChoice==="Paper") win = compChoice==="Scissors" ? false: true;
    else if(playerChoice==="Scissors") win = compChoice==="Rock" ? false: true;
    if(!flag) showWinner(win);
}

rock.addEventListener("click", ()=>{
    playerChoice = "Rock";
    playGame(playerChoice);
})
paper.addEventListener("click", ()=>{
    playerChoice = "Paper";
    playGame(playerChoice);
})
scissors.addEventListener("click", ()=>{
    playerChoice = "Scissors";
    playGame(playerChoice);
})

