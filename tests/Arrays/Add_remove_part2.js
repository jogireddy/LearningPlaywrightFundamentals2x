let arr = [1, 2, 3];
arr.push(4,5,6);
console.log(arr);

//Slice
arr.splice (2,1);
console.log(arr);


// 2(index position) - postion 0- deleting index -here zero indicates no deletion
// 99-> insertion at the index 2
// arr.splice(2,0,99);
// console.log(arr);

//arr.splice(2,1,99);   2- index , 1- delete at index 2, 99 -add it in index2
//console.log(arr);

arr.splice(1,2,10,20) // index -1 , 2 - delete two items , add 10 and 20
console.log(arr);


