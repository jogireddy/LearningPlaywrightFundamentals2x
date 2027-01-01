let results = ["pass", "fail","pass", "error", "fail"];

//indexOf-> returns the first index . -1 incase of not found
results.indexOf("fail");//1
results.indexOf("SKIP");//-1

//last Index of
  results.lastIndexOf("fail");//4

//incdues returns boolean
 results.includes("error") // true
 results.includes("skip") //false


 //find - returns first matchig element
 let nums =[10,20,30,40];
 nums.find(x => x<40); // 10,20,30

 //find Index
 nums.findIndex(n => n<40); // 0 1 2 ->indexes
 
 //last Index
 nums.findLast(n => n>30); // 40  
 nums.findLastIndex(n => n>30); // 3-postion of number-Index