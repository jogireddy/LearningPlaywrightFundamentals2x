let tests = ["login", "checkout", "search"];

for (let i = 0; i < tests.length; i++) {
    console.log(tests[i]);
}

console.log("--------------")

// for...of (cleanest for values)

for (let test of tests)
{
    console.log(test);
}
console.log("--------------")

//for each
tests.forEach((test,index) => {
   console.log(test, index);
});

console.log("--------------")

let students = ["methis", "senthil", "ajay", "rahul"];

for(let student in students )
{
    console.log(student , "-->" , students[student]);
}

console.log("--------------")

for(let [i,test] of tests.entries()){

    console.log(i,test);
}
