// Bagian A2: Tes koneksi pertama
console.log("JavaScript Pertemuan 6 aktif");

// Bagian C: Variable menyimpan keadaan program
const eventName = "TechStarter Day";
const maxSeats = 40;
let registered = 27;

console.log(eventName);
console.log(maxSeats);
console.log(registered);

// Bagian D: Menghitung sisa kursi awal (tes logika sederhana)
const remaining = maxSeats - registered;
console.log(`Sisa kursi: ${remaining}`);

// Bagian E: Function untuk mengecek ketersediaan kursi (bisa dipakai ulang)
function checkSeats(requested) {
  const remaining = maxSeats - registered;

  // Validasi input: harus bilangan bulat dan lebih dari 0
  if (!Number.isInteger(requested) || requested <= 0) {
    return "Masukkan jumlah kursi berupa bilangan bulat lebih dari 0.";
  }

  // Keputusan ketersediaan
  if (requested <= remaining) {
    return `Tersedia. Sisa saat ini ${remaining} kursi.`;
  }

  return `Tidak cukup. Hanya tersisa ${remaining} kursi.`;
}

// Bagian F: Event Listener pada tombol Cek Sisa Kursi
const checkSeatBtn = document.querySelector("#checkSeatBtn");

checkSeatBtn.addEventListener("click", function () {
  const requested = Number(prompt("Berapa kursi yang ingin dicek?"));
  const result = checkSeats(requested);
  console.log(result);
  alert(result);
});

// Bagian G: Simulasi perubahan state menggunakan let
function registerSeats(requested) {
  const remaining = maxSeats - registered;

  if (!Number.isInteger(requested) || requested <= 0) {
    return "Input tidak valid.";
  }

  if (requested > remaining) {
    return `Gagal. Hanya tersisa ${remaining} kursi.`;
  }

  registered = registered + requested;
  return `Berhasil. Total terdaftar sekarang ${registered}.`;
}
const seatForm = document.querySelector("#seatForm");
const seatRequestInput = document.querySelector("#seatRequest");
const seatMessage = document.querySelector("#seatMessage");

function setStatus(message, type) {
  if (!seatMessage) return;
  seatMessage.textContent = message;
  seatMessage.classList.remove("neutral", "success", "error");
  seatMessage.classList.add(type);
}

if (seatForm && seatRequestInput && seatMessage) {
  seatForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const rawValue = seatRequestInput.value.trim();
    const requested = Number(rawValue);
    const remaining = maxSeats - registered;

    if (rawValue === "" || !Number.isInteger(requested) || requested <= 0) {
      setStatus("Masukkan jumlah kursi bulat lebih dari 0.", "error");
      return;
    }

    const result = checkSeats(requested);

    if (requested <= remaining) {
      setStatus(result, "success");
    } else {
      setStatus(result, "error");
    }
  });

  seatRequestInput.addEventListener("input", function () {
    setStatus("Nilai berubah. Tekan Cek Kursi untuk memeriksa.", "neutral");
  });
}