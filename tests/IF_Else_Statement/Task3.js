// let expected = "login successful";
// let actual = "Invalid Credentials";

// if (expected === actual) {
//     console.log("✅ Test Passed");

// } else {
//     console.log(`❌ Test Failed - Expected: ${expected}, got actual: ${actual}`);
// }

//Dyamic Test Case

import readline from "readline";

const rl= readline.createInterface({

    input : process.stdin,
    output : process.stdout
})

rl.question("enter expected result ", function(expected) {
    rl.question("enter actual result ", function(actual) {
        if (expected === actual) {
            console.log("✅ Test Passed");
        } else {
            console.log(`❌ Test Failed - Expected: ${expected},   got actual: ${actual}`);
        }
        rl.close();
    });
});