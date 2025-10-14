// //Destructuring & Module
// //1. Destructuring
// let numbers = [1, 2, 3, 4, 5]; //Structuring

// //Destructuring
// // let num1 = numbers[0];
// // let num2 = numbers[1];
// // let num3 = numbers[2];
// // let num4 = numbers[3];
// // let num5 = numbers[4];

// //Desctructuring ES6
// // const [num1, num2, num3, num4, num5] = numbers;

// //Destructuring sebagian item saja
// // const [, num2, num3, ,] = numbers;
// // console.log(num2, num3);

// //Destructuring dengan rest parameter
// const [num1, ...rest] = numbers;
// console.log(num1, rest);

// //Destructuring pada objek 
// const student = {
//     fullName: "John",
//     age: 25,
//     isActive: true,

// };

// const { fullName, age, isActive} = student;

// // cons { fullName, age, isActive } = student;
// //Destructuring sebagai item
// // const { age } = student;
// // console.log(age);
// // //Destructuring dengan rest parameter
// // const  { fullName }


// //Module
import { student } from "./data.js" //frond-end
//const student = require(".data.js"); //back-end
console.log(student);
sayGreetings();