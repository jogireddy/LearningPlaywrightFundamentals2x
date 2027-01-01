let a = 5;
let b = 2;
let c = 3;

if (a===b && a===c) {
    console.log("Equilateral Triangle");
}
else if ( a===b || b===c || a===c) {
    console.log("Isosceles Triangle");
}
else {
    console.log("Scalene Triangle");
}