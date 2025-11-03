let userScore = 0;
let computerScore = 0;

const choicesEl = document.querySelectorAll('.choice');
const userScoreEl = document.querySelector('#user-score');
const compScoreEl = document.querySelector('#computer-score');
const msg = document.querySelector('#msg');
const resetGameBtn = document.querySelector('#reset-btn');

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    let randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
}

const drawGame = () => {
    msg.innerHTML = "Game is tie! Play again!";
    msg.style.backgroundColor = "#081b31";
}

const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin) {
        userScore++;
        // console.log(`user score is ${userScore}`);
        // console.log(userScoreEl);
        userScoreEl.innerHTML = userScore;
        msg.innerHTML = `You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    } else {
        computerScore++;
        // console.log(`comp score is ${computerScore}`);
        compScoreEl.innerHTML = computerScore;
        msg.innerHTML = `Computer wins! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
    
}

const playGame = (userChoice) => {
    //console.log("User has selected", userChoice);
    const compChoice = genCompChoice();
    //console.log("Comp has selected", compChoice);

    if(userChoice === compChoice) {
        //draw game
        drawGame();
    } else {
        let userWin = true;
        if(userChoice === "rock") {
            // paper, scissors
            userWin = compChoice === "paper" ? false : true;
            //console.log(`user wins ${userWin}`);
        } else if(userChoice === "paper") {
            // rock, scissors
            userWin = compChoice === "scissors" ? false: true;
            //console.log(`user wins ${userWin}`);
        } else {
            // rock, paper
            userWin = compChoice === "rock" ? false : true;
          //  console.log(`user wins ${userWin}`);
        }
        //console.log(`user wins ${userWin}`);
        showWinner(userWin, userChoice, compChoice);
    }

}

choicesEl.forEach((choice) => {
    //console.log(choice);
    choice.addEventListener('click', () => {
        let userChoice = choice.getAttribute('id');
        //console.log('choice was clicked!', userChoice);
        playGame(userChoice);
    })
})

resetGameBtn.addEventListener('click', () => {
    // console.log("reset game pressed");
    userScore = 0;
    computerScore = 0;
    userScoreEl.innerHTML = 0;
    compScoreEl.innerHTML = 0;
    msg.innerHTML = "Play your move";
    msg.style.backgroundColor = "#081b31";
})