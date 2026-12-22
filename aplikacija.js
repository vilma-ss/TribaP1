const platno = document.getElementById("platno");
const ctx = platno.getContext("2d");
//console.log("test2");

// funkcija za crtanje tacke
function nacrtajTacku(red, kolona, e) {
  const okvir = platno.getBoundingClientRect();
  let x = e.clientX - okvir.left;
  let y = e.clientY - okvir.top;
  ctx.fillStyle = "red";
  ctx.beginPath();
  ctx.arc(x, y, 50, 0, Math.PI * 2);
  ctx.fill();
}
