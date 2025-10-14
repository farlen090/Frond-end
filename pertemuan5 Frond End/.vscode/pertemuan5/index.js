//IIFI & Callback Function
//1. IIFE ( Immediately invoked Function Expression)
//   self-executing anonymous Function
// (function (){
//     console.log("Hello World");
// })();
// // IIFI with parameter & return value
// let output = (function (fullName){
//     return "Hello " + fullName;
//    Argument
// })("Prayer");
// console.log(output);

//2. Callback Function
// function passed into another function as an argument
// function greetings(callback){
//     callback()
// }
// // callback must be an anonymous function
// greetings(function (){
//     console.log("Hello Callback")
// })
// // function passed into another function as an argument
// function greetings(callback){
//     let result = callback("Prayer")
//     return result
// }
// // callback must be an anonymous function
// let output = greetings(function (fullName){
//     return "Hello" + " " + fullName
// })
// console.log(output)