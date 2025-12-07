let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const form = document.getElementById("form");
const list = document.getElementById("transaction-list");
const saldoEl = document.getElementById("saldo");
const pemasukanEl = document.getElementById("pemasukan");
const pengeluaranEl = document.getElementById("pengeluaran");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const jenis = document.getElementById("jenis").value;
  const nominal = Number(document.getElementById("nominal").value);
  const kategori = document.getElementById("kategori").value;

  transactions.push({ id: Date.now(), jenis, nominal, kategori });
  saveData();
  render();
  form.reset();
});

function saveData() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

function render() {
  list.innerHTML = "";
  let pemasukan = 0;
  let pengeluaran = 0;

  transactions.forEach(t => {
    if (t.jenis === "pemasukan") pemasukan += t.nominal;
    else pengeluaran += t.nominal;

    list.innerHTML += `
      <li>
        ${t.kategori} - Rp ${t.nominal.toLocaleString("id-ID")}
      </li>
    `;
  });

  pemasukanEl.textContent = pemasukan.toLocaleString("id-ID");
  pengeluaranEl.textContent = pengeluaran.toLocaleString("id-ID");
  saldoEl.textContent = (pemasukan - pengeluaran).toLocaleString("id-ID");
}

render();
