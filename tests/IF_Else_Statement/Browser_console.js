function checkLeapYear() {
    // 1. Capture user input at runtime (returns a string)

    let userInput = prompt("Enter a year to check if it is a leap year or not: ");

    // 2. Convert the text input into a number
    let year = Number(userInput);

    // 3. Validate that the input is a real, positive number

    if (!userInput || isNaN(year) || year <= 0) {
        console.log("Please enter a valid positive year.");
        return;
    }

    // 4. Run the leap year logic dynamically

    if (year % 4 === 0 && year % 100 !== 0 && year % 400 === 0) {
        console.log(year + " is a leap year.");
    } else {
        console.log(year + " is not a leap year.");
    }
}

checkLeapYear();

