// let healthCheck = 94;

// if (healthCheck === 100) {
//     console.log("Green Build");
// } else if (healthCheck >= 90 && healthCheck < 100) {
//     console.log("Stable - Investigate failures");
// } else if (healthCheck >= 70 && healthCheck < 90) {
//     console.log("Unstable");
// } else {
//     console.log("Broken Build - Block deployment");
// }

import readline from "readline";

const rl= readline.createInterface({

     input : process.stdin,
     output: process.stdout});

     rl.question("Enter health check value ", function(healthCheck) {

        let healthCheckValue = Number(healthCheck);

         if (healthCheck === 100) {
        console.log("Green Build");
    } else if (healthCheck >= 90 && healthCheck < 100) {
        console.log("Stable - Investigate failures");
    } else if (healthCheck >= 70 && healthCheck < 90) {
        console.log("Unstable");
    } else {
        console.log("Broken Build - Block deployment");
    }

    rl.close();
});