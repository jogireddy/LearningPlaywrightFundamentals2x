if("hello") console.log("String is truthy!"); 
if(50) console.log("Number is truthy!");
if(true) console.log("Boolean is truthy!");
if([]) console.log("Empty array is truthy!");
if({}) console.log("Empty object is truthy!");


if(null) console.log("Null is falsy!");
if(undefined) console.log("Undefined is falsy!");
if(NaN) console.log("NaN is falsy!");
if("") console.log("Empty string is falsy!");
if(0) console.log("Zero is falsy!");