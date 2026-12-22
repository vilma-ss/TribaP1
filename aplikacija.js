const platno = document.getElementById("platno");
const ctx = platno.getContext("2d");
//console.log("test2");

// funkcija za crtanje tacke
const razmak = 40;
const rub = 40;

function nacrtajTacke(redovi, kolone) {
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
