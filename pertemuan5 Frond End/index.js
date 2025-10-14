//IIFE & Callback Function
//1. IIFE (Immediately invoked Function Expression)
// self-executing anonymous Function
(function (){
    console.log("Hello world");
})();


//IIFE with parameter & return value
let output = (function (fullName){
    return "Hello world + fullName";
})("John Doe");
console.log(output);

//CallBack 
// function passed into another function as an argument

function greetings(Helloworld ){ 
   let result = callback()
   console.log(result);
}
// callback must be an anonymous function
greetings(function (fullName) {
    console.log("Hello " + fullName);
});

//Callback function with parameter & return value


//Exercise #1
//Buatlah program untuk menghitung BMI
//dengan mneggunakan IIFE & callback Function



