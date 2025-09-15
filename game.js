let userScore=0;
let compScore=0;

let choices=document.querySelectorAll(".choice");
let msg=document.querySelector("#msg");
let userScorepar=document.querySelector("#user-score");
let compScorepar=document.querySelector("#comp-score");

const getChoice=()=>{
    const option=["Rock","Paper","Scissor"];
    let idx=Math.floor(Math.random()*3);
    return option[idx];


};

const drawGame=()=>{
    console.log("Game is Draw");
    msg.innerText="Draw!";
    msg.style.backgroundColor="#081b31";
};
const showWinner=(userWin)=>{
    if(userWin){
        userScore++;
        userScorepar.innerText=userScore;
       console.log("You Win!");
       msg.innerText="You Win!";
       msg.style.backgroundColor="Green";
    }
    else{
        compScore++;
        compScorepar.innerText=compScore;
        console.log("You Lose,Play Again!");
         msg.innerText="You Lose,Play Again!";
         msg.style.backgroundColor="Red";
    
    }

};
const playGame=(userChoice)=>{
    console.log("User Choice=",userChoice);
    const compChoice=getChoice();
    console.log("Computer Choice=",compChoice);
    if(userChoice===compChoice){
        drawGame();
    }else{
        let userWin=true;
        if(userChoice==="Rock"){
            userWin=compChoice==="Paper"? false:true ;
        }else if(userChoice==="Paper"){
            userWin=compChoice==="Scissor"?false:true;
        }else{
            userWin=compChoice==="Rock"?false:true;
        }
        showWinner(userWin);
    }


};



choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        let userChoice=choice.getAttribute("id");
        playGame(userChoice);

    });
});
