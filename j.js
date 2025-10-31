// let nis = 123456;
// let nama = "Taqy";
// let nilai = 40;
// let grade;

// if(nilai<60){
//     grade = "D";
// } else if (nilai<70){
//     grade ="C";
// }else if (nilai<80){
//     grade = "B";
// } else if (nilai<90){
//     grade = "A";
// }else if (nilai<100){
//     grade = "A+";
// }
// document.getElementByld("a")
// document.write("grade nilai siswa X SIJA 1 adalah <br><br>");
// document.write("nis anda adalah" + nis + "<br>");
// document.write("nama anda adalah" + nama +"<br>");
// document.write("grade anda adalah"+ grade +"<br>");
// //alert("grade anda adalah"+grade);

// let ma = ["Furqon","Taqy","Sibalun"];
// ma.push("rizky","hafidz","Lopi");
// ma.pop();
// ma.shift();
// document.write(ma);
// console.log(ma);

// let saldo = 220000;
// let hutang = 50000;
// let saldotambah = 7000;
// let uang = saldo - hutang + saldotambah;
// document.write(`
//   <br> saldo awal saya awalnya adalah ${saldo}, dan saya mendapat saldo tambahan
//    sebesar ${saldotambah}, dan saya memiliki hutang ${hutang}, sehingga saya 
//    memiliki saldo sekarang sebesar ${uang}
// `);

// let x = 100;
// let y = 5000;
// document.write( `<br>nilai x adalah ${x} dan nilai y adalah ${y}, maka hasil dari x + y adalah ${
//     x * y
//   }`
// );

// let age = 25;
// let message = age >= 18 ? "You are an adult" : "You are a minor";
// console.log(message)

// let skor = 95
// let nilai = skor < 50 ? "E"
//MATERI BARU
function nama(){
    return "Muhammad Taqy Abdurrahman Khirom"
}
function umur(){
    return 15
}
function alamat(){
    return " Padasuka, Kec. Ciomas, Kabupaten Bogor, Jawa Barat "
}
function jurusan(){
    return "Sistem Informatika Jaringan dan Aplikasi"
}
function Citacita(){
    return "Sukses dunia akhirat"
}

function kelas(){
    console.log(`10 SIJA`);
}
kelas();

function school(){
    return "SMK TI BAZMA";
}

function sapaNama(nama) {
    console.log("Halo" + nama + ", selamat belajar javascript!");
}

document.write(`perkenalkan nama saya ${nama()} saya duduk di bangku kelas ${kelas()}saya bersekolah di ${school()} dan umur saya ${umur()} tahun, alamat saya berada di ${alamat()}
Saya memiliki cita cita yaitu menjadi orang yang ${Citacita()}<br><br>` );
// sapaNama("Taqy");
// sapaNama("taq");

