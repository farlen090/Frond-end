// Buatlah program untuk menghitung BMI
// dengan menggunakan IIFE & callback Function
// gunakan parameter & return value
// Bisa dilihat pada mini exercise sebelumnya

// Nama : Farlen Munggilung
// NIM : 105022410083

(function(berat, tinggi, callback) {
    const bmi = berat / (tinggi * tinggi);
    const result = callback(bmi);
    console.log(result);
})(65, 1.77, function(bmi) {
    return bmi > 25 
        ? "BMI anda adalah " + bmi + ": kelebihan berat badan"
        : "BMI anda adalah " + bmi + ": berat badan normal";
});
