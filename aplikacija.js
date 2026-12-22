const platno = document.getElementById("platno");
const ctx = platno.getContext("2d");
const brojRedova = document.getElementById("redovi");
const brojKolona = document.getElementById("kolone");
const pocetak = document.getElementById("pocetak");
//console.log("test2");

// funkcija za crtanje tacke
const razmak = 30;
const rub = 40;
const redovi = Number(brojRedova.value);
const kolone = Number(brojKolona.value);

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

pocetak.addEventListener("click", function () {
  nacrtajTacke(redovi, kolone);
});
