function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user && pass) {
    localStorage.setItem("user", user);
    window.location.href = "dashboard.html";
  } else {
    alert("Isi username dan password!");
  }
}

function logout() {
  localStorage.removeItem("user");
  localStorage.removeItem("aspirasi");
  window.location.href = "index.html";
}

function kirimAspirasi() {
  const teks = document.getElementById("aspirasi").value;
  if (!teks) {
    alert("Aspirasi tidak boleh kosong!");
    return;
  }

  const user = localStorage.getItem("user");
  const waktu = new Date().toLocaleString();

  const data = JSON.parse(localStorage.getItem("aspirasi")) || [];
  data.push(`${user} | ${waktu}<br>${teks}`);

  localStorage.setItem("aspirasi", JSON.stringify(data));
  document.getElementById("aspirasi").value = "";
  tampilkanAspirasi();
}

function tampilkanAspirasi() {
  const list = document.getElementById("listAspirasi");
  list.innerHTML = "";

  const data = JSON.parse(localStorage.getItem("aspirasi")) || [];
  data.forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = item;
    list.appendChild(li);
  });
}

/* Proteksi Dashboard */
if (window.location.pathname.includes("dashboard")) {
  const user = localStorage.getItem("user");
  if (!user) {
    window.location.href = "index.html";
  } else {
    document.getElementById("welcomeUser").innerText =
      "Selamat datang, " + user;
    tampilkanAspirasi();
  }
}
