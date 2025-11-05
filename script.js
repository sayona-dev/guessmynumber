'use strict';

//function to generate random number between 1 and 20
function numberGenerator(){
    return  Math.floor(Math.random() * 20) + 1;
}
//function to reset the game
function resetGame(){
    return numberGenerator();
}

//Computer number value
let computerNumber = resetGame();

//Game data
let gameData = {
    score: 20,
    highScore: 0
}


//function to reset the game
document.querySelector('.btn.again').addEventListener('click' , function(){
    computerNumber = numberGenerator();
    gameData.score = 20;
    document.querySelector('.score').textContent = gameData.score;
    document.querySelector('.userGuess').value = '';
    document.querySelector('.message').textContent = 'Start guessing...';
    document.querySelector('.number').textContent = '?';
    document.querySelector('body').style.backgroundColor = '#222';
});

//Checking the winner and the looser
document.querySelector('.btn.check').addEventListener('click' , function(){
    let guess = Number(document.querySelector('.userGuess').value);
//When there is no input    
    if(!guess){
        document.querySelector('.message').textContent = 'You must enter a number!';
    }
//When the player wins
    else if(guess === computerNumber) {
        document.querySelector('.message').textContent = 'Correct Number!';
        document.querySelector('.number').textContent = computerNumber;
        document.querySelector('body').style.backgroundColor = '#60b347';
        if(gameData.score > gameData.highScore){
            gameData.highScore = gameData.score;
            document.querySelector('.highscore').textContent = gameData.highScore;
        }
    }
//when the guess is wrong
    else if(guess !== computerNumber){
        if(gameData.score > 1){
            document.querySelector('.message').textContent = guess > computerNumber ? 'Too High' : 'Too Low' ;
            document.querySelector('.score').textContent = --gameData.score;
        } else {
            document.querySelector('.message').textContent = 'You lost the game!';
            document.querySelector('.score').textContent = 0;
        }   
    }
});
