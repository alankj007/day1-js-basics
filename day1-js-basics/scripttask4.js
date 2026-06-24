// Hardcoded secret answer
const secretAnswer = 5; 

// prompt() opens a pop-up in the browser asking for input
let userGuess = prompt("Guess a number between 1 and 10:"); 

// Number() converts the typed text into an actual number
if (Number(userGuess) === secretAnswer) {
    console.log("Congratulations! You guessed the right number!");
} else {
    console.log("Sorry, wrong guess. The correct answer was 5.");
}