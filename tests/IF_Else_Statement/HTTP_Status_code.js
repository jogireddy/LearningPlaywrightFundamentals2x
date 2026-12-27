// let statusCode = 200;

// if (statusCode >= 200 && statusCode < 300) {
//     console.log("Request was successful.");
// }
// else if (statusCode >= 300 && statusCode < 400) {
//     console.log("Redirection was successful.");
// }
// else if (statusCode >= 400 && statusCode < 500) {
//     console.log("Client error occurred.");
// }
// else if (statusCode >= 500 && statusCode < 600) {
//     console.log("Server error occurred.");
// }
// else {
//     console.log("An error occurred.");
// }

import readline from "readline";
//const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter the HTTP status code: ", (input) => {

    let statusCode = Number(input);

    if (statusCode >= 200 && statusCode < 300) {
        console.log("Request was successful.");
    }
    else if (statusCode >= 300 && statusCode < 400) {
        console.log("Redirection was successful.");
    }
    else if (statusCode >= 400 && statusCode < 500) {
        console.log("Client error occurred.");
    }
    else if (statusCode >= 500 && statusCode < 600) {
        console.log("Server error occurred.");
    }
    else {
        console.log("Invalid status code.");
    }

    rl.close();
});