//Asnchronous JavaScipt

//Synchronous -> single thread -> blocking
console.log("proses 1");
console.log("proses 2");
console.log("proses 3"); //Proses yg memakan waktu yg lama
console.log("proses 4");

//Asynchronous -> multi thread -> non blocking
//1. Paralel
// console.log("proses 1");
// // console.log("proses 2");
// setTimeout(() =>  { 
//     console.log("proses 1");
// }, 5000);
// setTimeout(() =>  { 
//     console.log("proses 2");
// }, 4000);
// setTimeout(() =>  { 
//     console.log("proses 3");
// }, 3000);
// setTimeout(() =>  { 
//     console.log("proses 4");
// }, 2000);

// //2. Concurrent
// setTimeout(() =>  { 
//     console.log("proses 1");
//     setTimeout(() =>  { 
//       console.log("proses 2");
//       setTimeout(() =>  { 
//         console.log("proses 1");
//     }, 5000);
//   }, 5000);
// }, 5000);

//Promise
// let condition = true;
// const newPromise = new Promise ((resolve, reject) => {
//     if(condition) {
//         resolve("Berhasil");
//     } else {
//         reject("Gagal");
//     }
// });
//Cara menggunakan Promise
//1. then - catch
// newPromise.then( (result) => console.log(result)); //Proses 1
// newPromise 
//     .then((result) => `${result} !!!`) //proses 1
//     .then((result2) => console.log(result2)) //proses2
//     .catch((error) => console.log(error));

//2. async / await
//Harus menggunakan fungsi

// const getPromise =  async () => {
//     const result = await newPromise;
//     console.log(resut);
// };

// getPromise();
//Ambil data dari API menggunakan promise fetch
fetch("https://jsonplaceholder.typicode.com/users")
    .then((result) => result.json())
    .then((json) => console.log(json))
    .catch((error) => console.log(error));

//Mini exercise
//Rubah then - catch diatas menggunakan async/await dan
//tampilkan field nama saja

const getDataJSON = async () => {
    const result = await fetch("https://jsonplaceholder.typicode.com/users");
    const json = await result.json();
    console.log(json);
    json.forEach(({ name }) => {
        console.log(name);
    });
};

getDataJSON();