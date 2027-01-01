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
const STORAGE_KEY = "techstarter.registrations.v1";

const registrationList = document.querySelector("#registrationList");
const registrationSummary = document.querySelector("#registrationSummary");
const registrationStatus = document.querySelector("#registrationStatus");
const registrationForm = document.querySelector("#registrationForm");
const participantNameInput = document.querySelector("#participantName");
const regSeatRequestInput = registrationForm.querySelector("#seatRequest");
const submitRegBtn = document.querySelector("#submitRegBtn");
const cancelEditBtn = document.querySelector("#cancelEditBtn");

let editingId = null;

function setStatus(message, type = "neutral") {
  if (!registrationStatus) return;
  registrationStatus.textContent = message;
  registrationStatus.dataset.status = type;
}

function loadRegistrations() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === null) return [];

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item &&
        typeof item.name === "string" &&
        Number.isInteger(Number(item.seats)) &&
        Number(item.seats) > 0
    );
  } catch (error) {
    console.error("Data localStorage tidak valid:", error);
    return [];
  }
}

let registrations = loadRegistrations();

function saveRegistrations() {
  const json = JSON.stringify(registrations);
  localStorage.setItem(STORAGE_KEY, json);
}

function getUsedSeats(excludeId = null) {
  return registrations.reduce((total, item) => {
    if (excludeId !== null && item.id === excludeId) return total;
    return total + Number(item.seats);
  }, 0);
}

function resetEditMode() {
  editingId = null;
  submitRegBtn.textContent = "Simpan Registrasi";
  cancelEditBtn.hidden = true;
  registrationForm.reset();
}

function startEdit(item) {
  editingId = item.id;
  participantNameInput.value = item.name;
  regSeatRequestInput.value = item.seats;
  submitRegBtn.textContent = "Update Registrasi";
  cancelEditBtn.hidden = false;
  participantNameInput.focus();
  setStatus("Mode edit aktif. Ubah data lalu tekan Update.", "neutral");
}

function deleteRegistration(id) {
  registrations = registrations.filter((item) => item.id !== id);
  if (editingId === id) {
    resetEditMode();
  }
  saveRegistrations();
  renderRegistrations();
  setStatus("Registrasi dihapus.", "success");
}

function renderRegistrations() {
  registrationList.replaceChildren();

  for (const item of registrations) {
    const li = document.createElement("li");

    const label = document.createElement("span");
    label.textContent = `${item.name} : ${item.seats} kursi `;

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => startEdit(item));

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Hapus";
    deleteButton.addEventListener("click", () => deleteRegistration(item.id));

    li.append(label, editButton, " ", deleteButton);
    registrationList.append(li);
  }

  const used = getUsedSeats();
  const remaining = maxSeats - used;
  registrationSummary.textContent = `${registrations.length} registrasi · ${used}/${maxSeats} kursi terpakai · sisa ${remaining}`;
}

registrationForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = participantNameInput.value.trim();
  const seats = Number(regSeatRequestInput.value);

  if (name.length < 2) {
    setStatus("Nama minimal 2 karakter.", "error");
    return;
  }

  if (!Number.isInteger(seats) || seats <= 0) {
    setStatus("Jumlah kursi harus bilangan bulat positif.", "error");
    return;
  }

  // Saat UPDATE, kursi record yang sedang diedit tidak dihitung dua kali
  const usedWithoutCurrent = getUsedSeats(editingId);
  if (usedWithoutCurrent + seats > maxSeats) {
    setStatus("Kursi tidak mencukupi.", "error");
    return;
  }

  if (editingId === null) {
    registrations.push({ id: Date.now(), name, seats });
    setStatus("Registrasi ditambahkan.", "success");
  } else {
    const index = registrations.findIndex((item) => item.id === editingId);
    if (index !== -1) {
      registrations[index] = { ...registrations[index], name, seats };
      setStatus("Registrasi diperbarui.", "success");
    }
    editingId = null;
    submitRegBtn.textContent = "Simpan Registrasi";
    cancelEditBtn.hidden = true;
  }

  saveRegistrations();
  renderRegistrations();
  registrationForm.reset();
});

cancelEditBtn.addEventListener("click", () => {
  resetEditMode();
  setStatus("Edit dibatalkan.", "neutral");
});

renderRegistrations();
// Bagian D: Konstanta endpoint & uji coba awal
const MENTOR_API_URL = "https://jsonplaceholder.typicode.com/users?_limit=5";

async function testMentorApi() {
  const response = await fetch(MENTOR_API_URL);
  console.log("status:", response.status);
  console.log("ok:", response.ok);
  const users = await response.json();
  console.table(users);
  return users;
}

// Bagian F: Selector & render aman (tanpa innerHTML untuk data eksternal)
const mentorStatus = document.querySelector("#mentorStatus");
const mentorList = document.querySelector("#mentorList");
const reloadMentorsButton = document.querySelector("#reloadMentors");

function renderMentors(users) {
  mentorList.replaceChildren();

  users.forEach((user) => {
    const card = document.createElement("article");
    card.className = "mentor-card";

    const name = document.createElement("h3");
    name.textContent = user?.name ?? "Tanpa Nama";

    const company = document.createElement("p");
    company.textContent = `Company: ${user?.company?.name ?? "-"}`;

    const email = document.createElement("p");
    email.textContent = `Email: ${user?.email ?? "-"}`;

    card.append(name, company, email);
    mentorList.append(card);
  });
}

// Bagian G: Fetch + 4 UI state (loading, success, empty, error)
async function loadMentors(endpoint = MENTOR_API_URL) {
  if (!mentorStatus || !mentorList) return;

  mentorStatus.textContent = "Memuat data mentor...";
  mentorStatus.className = "";
  mentorList.replaceChildren();

  try {
    const response = await fetch(endpoint);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const users = await response.json();
    if (!Array.isArray(users) || users.length === 0) {
      mentorStatus.textContent = "Belum ada mentor untuk ditampilkan.";
      mentorStatus.className = "";
      return;
    }

    renderMentors(users);
    mentorStatus.textContent = `${users.length} mentor berhasil dimuat.`;
    mentorStatus.className = "status-success";
  } catch (error) {
    console.error("Gagal memuat mentor:", error);
    mentorStatus.textContent =
      "Data mentor gagal dimuat. Periksa jaringan lalu coba lagi.";
    mentorStatus.className = "status-error";
  }
}

if (reloadMentorsButton) {
  reloadMentorsButton.addEventListener("click", () => loadMentors());
}

loadMentors();