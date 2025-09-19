// level 1

// 1
const operasi = new Promise((resolve) => {
  setTimeout(() => resolve("Operasi berhasil!"), 2000);
});

operasi
  .then((hasil) => console.log(hasil))
  .catch((e) => console.log("error:", e))
  .finally(() => console.log("proses selesai"));

// 2
const proses = new Promise((resolve, reject) => {
  let sukses = false;
  setTimeout(() => {
    if (sukses) {
      resolve("Data berhasil diproses");
    } else {
      reject("Operasi gagal");
    }
  }, 2000);
});

proses
  .then((msg) => console.log(msg))
  .catch((err) => console.log("error:", err))
  .finally(() => console.log("proses selesai"));

// 3
const hitung = new Promise((resolve) => {
  setTimeout(() => resolve(5), 1000);
});

hitung
  .then((j) => {
    console.log("langkah 1:", j);
    return j * 2;
  })
  .then((j) => {
    console.log("langkah 2:", j);
    return j + 10;
  })
  .then((j) => {
    console.log("langkah 3:", j);
    return j * 2;
  })
  .then((j) => {
    console.log("langkah 4:", j);
  })
  .catch((e) => console.log("error:", e))
  .finally(() => console.log("berhasil hitung"));

// level 2

// 4
fetch("https://equran.id/api/v2/surat/114")
  .then((res) => res.json())
  .then((data) => console.log(data))
  .catch((e) => console.log("error:", e))
  .finally(() => console.log("proses selesai"));

// 5
fetch("https://equran.id/api/v2/surat/114")
  .then((res) => {
    if (!res.ok) throw Error("API gagal diambil");
    return res.json();
  })
  .then((data) => console.log(data))
  .catch((e) => console.log("error:", e.message))
  .finally(() => console.log("proses selesai"));

// 6
fetch("https://equran.id/api/v2/surat/114")
  .then((res) => {
    if (!res.ok) throw Error("API gagal diambil");
    return res.json();
  })
  .then((data) => console.log(data))
  .catch((e) => console.log("error:", e.message))
  .finally(() => console.log("Proses selesai, apapun hasilnya"));

// level 3

// 7
const husna = fetch("https://api.myquran.com/v2/husna/semua");
const hadits = fetch("https://api.myquran.com/v2/hadits/arbain/semua");

Promise.race([husna, hadits])
  .then((res) => res.json())
  .then((data) => console.log("api paling cepat:", data))
  .catch((e) => console.log("error:", e));

// 8
Promise.allSettled([
  fetch("https://api.myquran.com/v2/quran/surat/semua"),
  fetch("https://api.myquran.com/v2/husna/semua"),
  fetch("https://api.myquran.com/v2/husna/salah"),
])
  .then((result) => {
    result.forEach((res, i) => {
      if (res.status === "fulfilled") {
        console.log(`API ${i + 1} sukses`);
      } else {
        console.log(`API ${i + 1} gagal`);
      }
    });
  });

// level 4

// 9
const surat = fetch("https://api.myquran.com/v2/quran/surat/semua");
const asmaulhusnahusna = fetch("https://api.myquran.com/v2/husna/semua");
const arbain = fetch("https://api.myquran.com/v2/hadits/arbain/semua");

Promise.all([surat, husna, arbain])
  .then((responses) => Promise.all(responses.map((r) => r.json())))
  .then((data) => {
    console.log("Dashboard siap!");
    console.dir(data, { depth: null });
  })
  .catch(() => console.log("Gagal memuat dashboard"));

// 10
const timeout = new Promise((_, reject) => {
  setTimeout(() => reject("Timeout: API terlalu lama"), 5000);
});

Promise.race([
  fetch("https://equran.id/api/v2/surat/1"),
  timeout
])
  .then((res) => res.json())
  .then((data) => console.log("Data berhasil:", data))
  .catch((err) => console.log(err));
