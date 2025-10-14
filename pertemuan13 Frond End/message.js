import helloWorld from './helloWorld.js';

async function messages() {
  const msg = await helloWorld();
  console.log(msg);
}

messages();

//Penggunaan await dalam fungsi messages diperlukan karena fungsi helloWorld bersifat asynchronous dan mengembalikan Promise. Tanpa await, eksekusi kode akan terus berlanjut tanpa menunggu Promise terselesaikan, sehingga yang diperoleh adalah objek Promise dalam keadaan tertunda, bukan nilai "Hello World!" yang diharapkan.
//Apabila await dihapus, variabel msg akan berisi objek Promise yang belum terselesaikan, dan program akan langsung mengeksekusi console.log tanpa menunggu 2 detik. Akibatnya, output yang ditampilkan bukan string "Hello World!" melainkan representasi objek Promise.
//Sementara itu, export dan import digunakan untuk menerapkan prinsip modularitas dalam pengembangan perangkat lunak. Dengan memisahkan kode ke dalam modul terpisah, kode menjadi lebih terstruktur, mudah dikelola, dan dapat digunakan kembali di berbagai bagian aplikasi.