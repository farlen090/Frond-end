import ambilDataUser from './ambilDataUser.js';

ambilDataUser();

//Kita butuh .json() karena response dari fetch() masih berupa data mentah. Method ini mengubah data JSON dari API menjadi objek JavaScript yang bisa kita pakai.
//Untuk error handling, tambahkan pengecekan if (!response.ok) untuk throw error, dan .catch() di akhir untuk menangani semua jenis error seperti jaringan down atau response gagal.

