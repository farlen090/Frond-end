// //JavaScript Function
// //Cara 1. Function declaration
// function greetings() {
//   console.log("Hello world")
// }

// greetings() // Function call

// //Cara 2. Function expression
// const greetings2 = function () {
//   console.log("Hello world")
// }
// greetings()

// //Function with input value (argument & parameter) and return value (output)
// //
// function greetings(fullName){
//     return "Hello " + fullName
// }
// //          argument
// let output = greetings("John Doe")

// // Cara 2
// const greetings2 = function (fullName){
//     return "Hello world " + fullName
// }
// let output2 = greetings2("Jane Doe")
// console.log(output2)

//Global, local, dan Block Scope dari variabel
let x = 10;
console.log(x);
function func1() {
  let y = 20;
  console.log(x); //10
  if (true) {
    console.log(x);
    console.log(y);
    console.log(z);
  }
}
//console.log(y)
func1();

//Mini exercise
//Modifikasi exercise terakhir ttg menghitung BMI
//Buatlah dengan enggunakan fungsi dimana berat dan tinggi
//dimasukan sebagai argumen dan outputnya adalah BMI

function calculateBMI(berat, tinggi) {
  const bmi = berat / (tinggi * tinggi);
  return bmi > 25
    ? "BMI anda adalah " + bmi + ": kelebihan berat badan"
    : "BMI anda adalah " + BMI + ": berat badan normal";
}
let output = calculateBMI(65, 1.77);
console.log(output);
