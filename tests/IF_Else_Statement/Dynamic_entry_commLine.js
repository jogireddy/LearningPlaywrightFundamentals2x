//1. Import the readline module
import readline from "readline";
// 2. Connect your keyboard and screen

const r = readline.createInterface({ // •  Saves this active connection into a short variable named rl (short for readline).
    input: process.stdin, //Tells Node.js to listen to Standard Input (your keyboard).
    output: process.stdout //Tells Node.js to print text to Standard Output (your terminal screen).
});

// 3 Ask the question and wait for the answer

r.question("enter the year : ", (userInput) => {

    //4. Convert the user input into a number and store it in a variable named year.
    const year = Number(userInput);

    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        console.log(year + " is a leap year.");
    } else {
        console.log(year + " is NOT a leap year.");
    }

    r.close(); // 4. Close the connection to the keyboard and screen.

});


