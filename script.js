const form = document.getElementById("form");
const hasil = document.getElementById("hasil");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let nama = document.getElementById("nama").value;
  let produk = document.getElementById("produk").value;
  let harga = Number(document.getElementById("harga").value);
  let jumlah = Number(document.getElementById("jumlah").value);

  if (nama == "" || produk == "" || harga == 0 || jumlah == 0) {
    alert("Semua data harus diisi!");
    return;
  }

  let total = harga * jumlah;
  let bonus = 0;

  if (total >= 400000) {
    bonus = 50000;
  }

  let bayar = total - bonus;

  hasil.style.display = "block";

  hasil.innerHTML = `
<h3>Hasil Perhitungan</h3>

<p><b>Nama Pelanggan :</b> ${nama}</p>

<p><b>Nama Produk :</b> ${produk}</p>

<p><b>Total Belanja :</b> Rp ${total.toLocaleString("id-ID")}</p>

<p><b>Bonus :</b> Rp ${bonus.toLocaleString("id-ID")}</p>

<p><b>Total Bayar :</b> Rp ${bayar.toLocaleString("id-ID")}</p>
`;
});
