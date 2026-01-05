
 
// // Missing closing bracket
// function greet(name {
// console.log("Hello " + name);
// }
// // Missing quotes
// let message = Hello World;
// // Typo in keyword
// functio add(a, b) {
// return a + b;
// }
// // Missing semicolon (sometimes)
// let x = 5
// let y = 10


// Missing closing bracket
function greet(name ){
return"Hello " + name;
}
let name = "Gahumure";
var student = greet(name);
console.log(student)


// Missing quotes
let message = "Hello World";
// Typo in keyword
function add(m, u) {
return m+ u;
}
let m = 2;
let u = 5

let answer = add(m,u);
console.log(answer);
// Missing semicolon (sometimes)
let x = 5;
let y = 10;




// // ReferenceError: Variable not defined
// console.log(username); // username was never declared
// // TypeError: Cannot read property of undefined
// let user;
// console.log(user.name); // user is undefined
// // TypeError: Not a function
// let calculate = 5;
// calculate(); // 5 is not a function
// // RangeError: Maximum call stack exceeded
// function infiniteLoop() {
// infiniteLoop(); // Calls itself forever
// }


let username = "Bruce"
// ReferenceError: Variable not defined
console.log(username); // username was never declared

// TypeError: Cannot read property of undefined
let user = {
    name: "tilly",
    age : 23
}
console.log(user.name); // user is undefined
console.log(user.age);

// TypeError: Not a function
function calculate(a,b){
    return(a*b)
}
let a = 5
let b = 900
 let total = calculate(a,b)
 console.log(total);
calculate(); // 5 is not a function

// RangeError: Maximum call stack exceeded
function infiniteLoop() {
infiniteLoop(); // Calls itself forever
}