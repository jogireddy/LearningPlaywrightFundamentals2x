let n = 1;

do {
    console.log(n);
} while (n < 3);


//why infinite loop is not happening here because we are not incrementing the value 
// of n inside the loop.
//  So, the condition n < 3 will always be true, and the loop will continue indefinitely. 
// To avoid an infinite loop, we need to increment the value of n inside the loop.
