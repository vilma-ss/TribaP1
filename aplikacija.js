const platno = document.getElementById("platno");
const ctx = platno.getContext("2d");
const brojRedova = document.getElementById("redovi");
const brojKolona = document.getElementById("kolone");
const pocetak = document.getElementById("pocetak");
const upozorenje = document.getElementById("upozorenje");
//console.log("test2");

// funkcija za crtanje tacke
const razmak = 30;
const rub = 40;
let brojRedovaTable = 0;
let brojKolonaTable = 0;

function nacrtajTacke(redovi, kolone) {
  platno.width = razmak * (kolone - 1) + 2 * rub;
  platno.height = razmak * (redovi - 1) + 2 * rub;
  let y = rub;
  for (let i = 0; i < redovi; i++) {
    let x = rub;
    for (let j = 0; j < kolone; j++) {
      ctx.fillStyle = "red";
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fill();
      x += razmak;
    }
    y += razmak;
  }
}
//nacrtajTacke(20, 20);

//crtanje tacaka na klik dugmeta za pocetak
pocetak.addEventListener("click", function () {
  const redovi = Number(brojRedova.value);
  const kolone = Number(brojKolona.value);
  if (
    redovi < 2 ||
    redovi > 20 ||
    kolone < 2 ||
    kolone > 20 ||
    !Number.isInteger(redovi) ||
    !Number.isInteger(kolone)
  ) {
    upozorenje.textContent = "Unosi nisu u dozvoljenom intervalu";
    return;
  }
  upozorenje.textContent = "";
  brojRedovaTable = redovi;
  brojKolonaTable = kolone;
  nacrtajTacke(redovi, kolone);
});

// pravljenje trokuta na klik tacke
platno.addEventListener("click", function (e) {
  let tackaX = e.offsetX;
  let tackaY = e.offsetY;
  let tackaKolona = Math.round((tackaX - rub) / razmak);
  let tackaRed = Math.round((tackaY - rub) / razmak);
  if (
    tackaKolona < 0 ||
    tackaKolona >= brojKolonaTable ||
    tackaRed < 0 ||
    tackaRed >= brojRedovaTable
  ) {
    upozorenje.textContent = "Niste kliknuli na tacku";
    return;
  }
  upozorenje.textContent = "";
  console.log(tackaRed, tackaKolona);
});
