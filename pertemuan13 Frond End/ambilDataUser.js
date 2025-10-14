export default async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    
    const users = await response.json();
    users.forEach(({ name }) => console.log(`Nama Lengkap: ${name}`));
    
    return users;
    
  } catch (error) {
    console.error('Error mengambil data user:', error.message);
    throw error;
  }
}


//penjelasan nomor 3
//Perbedaan utama antara Promise chaining dan async/await terletak pada gaya penulisan dan cara penanganan kode asinkron.
//Promise chaining menggunakan metode .then() dan .catch() yang membuat kode terlihat seperti rantai operasi, 
//sedangkan async/await memungkinkan penulisan kode asinkron dengan gaya yang mirip synchronous, sehingga lebih mudah dibaca dan dikelola. 