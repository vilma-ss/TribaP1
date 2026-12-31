const platno = document.getElementById("platno");
const ctx = platno.getContext("2d");
const brojRedova = document.getElementById("redovi");
const brojKolona = document.getElementById("kolone");
const pocetak = document.getElementById("pocetak");
const upozorenje = document.getElementById("upozorenje");
const naPotezu = document.getElementById("na-potezu");
const igrac1 = document.getElementById("igrac1");
const igrac2 = document.getElementById("igrac2");
const poljeSeed = document.getElementById("seed");
const posebna = document.getElementById("posebna");
const reset = document.getElementById("reset");
const prviPotez = document.getElementById("prvi-potez");
const prethodni = document.getElementById("prethodni");
const sljedeci = document.getElementById("sljedeci");
const pregled = document.getElementById("pregled");
const igra = document.getElementById("igra");

let razmak = 30;
const rub = 40;
let brojRedovaTable = 0;
let brojKolonaTable = 0;
let izabraneTacke = [];
let igracNaPotezu = 1;
let odigraniTrouglovi = [];
let igraUToku = false;
let pobjednik = 1;
let vrstaIgrac1 = "covjek";
let vrstaIgrac2 = "covjek";
let izbaceneTacke = [];
let uredjivanje = false;
let boja1 = "#ff7b63";
let boja2 = "#00ffcc";
let prikazanPotez = 0;
let timer;

// funkcija za crtanje tacke
function nacrtajTacke(redovi, kolone) {
  const veca = Math.max(redovi, kolone);
  razmak = Math.min(56, Math.floor(600 / (veca - 1)));
  platno.width = razmak * (kolone - 1) + 2 * rub;
  platno.height = razmak * (redovi - 1) + 2 * rub;
  let y = rub;
  for (let i = 0; i < redovi; i++) {
    let x = rub;
    for (let j = 0; j < kolone; j++) {
      ctx.beginPath();
      ctx.arc(x, y, razmak / 7, 0, Math.PI * 2);
      if (jeIzbacena({ red: i, kolona: j }, izbaceneTacke)) {
        ctx.strokeStyle = "#6b76a8";
        ctx.lineWidth = 1;
        ctx.stroke();
      } else {
        ctx.fillStyle = "#a9b4e0";
        ctx.fill();
      }
      x += razmak;
    }
    y += razmak;
  }
}

function ispravnaTabla() {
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
    return false;
  }
  upozorenje.textContent = "";
  if (redovi !== brojRedovaTable || kolone !== brojKolonaTable) {
    izbaceneTacke = [];
  }
  brojRedovaTable = redovi;
  brojKolonaTable = kolone;
  return true;
}

//crtanje tacaka na klik dugmeta za početak
pocetak.addEventListener("click", function () {
  pregled.textContent = "";
  if (!ispravnaTabla()) return;
  clearTimeout(timer);
  uredjivanje = false;
  vrstaIgrac1 = igrac1.value;
  vrstaIgrac2 = igrac2.value;
  postaviSeed(Number(poljeSeed.value));
  nacrtajTacke(brojRedovaTable, brojKolonaTable);
  igraUToku = true;
  izabraneTacke = [];
  odigraniTrouglovi = [];
  igracNaPotezu = 1;
  ispisiIgraca();
  if (
    !postojiPotez(
      brojRedovaTable,
      brojKolonaTable,
      odigraniTrouglovi,
      izbaceneTacke,
    )
  ) {
    igraUToku = false;
    naPotezu.textContent = "";
    upozorenje.textContent = "Na ovoj ploči nema nijednog poteza";
    return;
  }
  timer = setTimeout(potezRacunara, 500);
});

// registrovanje klikova tacaka
platno.addEventListener("click", function (e) {
  if (!igraUToku && !uredjivanje) return;
  if (igraUToku && vrstaNaPotezu() !== "covjek") return;
  let tackaX = (e.offsetX * platno.width) / platno.clientWidth;
  let tackaY = (e.offsetY * platno.height) / platno.clientHeight;
  let tackaKolona = Math.round((tackaX - rub) / razmak);
  let tackaRed = Math.round((tackaY - rub) / razmak);
  if (
    tackaKolona < 0 ||
    tackaKolona >= brojKolonaTable ||
    tackaRed < 0 ||
    tackaRed >= brojRedovaTable
  ) {
    upozorenje.textContent = "Niste kliknuli na tačku";
    return;
  }
  upozorenje.textContent = "";
  if (uredjivanje) {
    const t = { red: tackaRed, kolona: tackaKolona };
    if (jeIzbacena(t, izbaceneTacke)) {
      izbaceneTacke = vratiTacku(t, izbaceneTacke);
    } else izbaceneTacke.push(t);
    nacrtajTacke(brojRedovaTable, brojKolonaTable);
    return;
  }
  if (jeIzbacena({ red: tackaRed, kolona: tackaKolona }, izbaceneTacke)) {
    upozorenje.textContent = "Tačka je izbačena";
    return;
  }
  upozorenje.textContent = "";
  const kliknuta = { red: tackaRed, kolona: tackaKolona };
  // drugi klik na istu tacku ponistava izbor
  if (jeIzbacena(kliknuta, izabraneTacke)) {
    izabraneTacke = vratiTacku(kliknuta, izabraneTacke);
  } else izabraneTacke.push(kliknuta);

  if (izabraneTacke.length < 3) {
    prikaziIzbor();
    return;
  }

  // crtanje trougla
  const a = izabraneTacke[0];
  const b = izabraneTacke[1];
  const c = izabraneTacke[2];
  izabraneTacke = [];
  prikaziIzbor();
  if (suKolinearne(a, b, c)) {
    upozorenje.textContent = "Sve tri tačke su na istoj pravoj";
  } else if (jedanDodirujeDrugi({ a, b, c }, odigraniTrouglovi)) {
    upozorenje.textContent = "Trouglovi se dodiruju. Nacrtajte neki drugi";
  } else {
    odigrajPotez(a, b, c);
    timer = setTimeout(potezRacunara, 500);
  }
});

// izabrane tacke i linija izmedju njih, prije nego sto trougao bude gotov
function prikaziIzbor() {
  prikaziPoteze(odigraniTrouglovi.length);
  const boja = bojaIgraca(igracNaPotezu);
  if (izabraneTacke.length === 2) {
    const a = izabraneTacke[0];
    const b = izabraneTacke[1];
    ctx.beginPath();
    ctx.moveTo(rub + a.kolona * razmak, rub + a.red * razmak);
    ctx.lineTo(rub + b.kolona * razmak, rub + b.red * razmak);
    ctx.strokeStyle = boja;
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  for (const tacka of izabraneTacke) {
    ctx.beginPath();
    ctx.arc(
      rub + tacka.kolona * razmak,
      rub + tacka.red * razmak,
      razmak / 5.5,
      0,
      Math.PI * 2,
    );
    ctx.fillStyle = boja;
    ctx.fill();
  }
}

function bojaIgraca(igrac) {
  if (igrac === 2) return boja2;
  else return boja1;
}

// crtanje trougla
function nacrtajTrougao(a, b, c, boja) {
  const x_a = rub + a.kolona * razmak;
  const y_a = rub + a.red * razmak;

  const x_b = rub + b.kolona * razmak;
  const y_b = rub + b.red * razmak;

  const x_c = rub + c.kolona * razmak;
  const y_c = rub + c.red * razmak;

  ctx.beginPath();
  ctx.moveTo(x_a, y_a);
  ctx.lineTo(x_b, y_b);
  ctx.lineTo(x_c, y_c);
  ctx.closePath();
  ctx.fillStyle = boja;
  ctx.globalAlpha = 0.25;
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = boja;
  ctx.lineWidth = 3;
  ctx.lineJoin = "round";
  ctx.shadowColor = boja;
  ctx.shadowBlur = 12;
  ctx.stroke();
  ctx.shadowBlur = 0;
}

// prikaz igraca na potezu
function ispisiIgraca() {
  naPotezu.textContent = "Na potezu: igrač " + igracNaPotezu;
  if (igracNaPotezu === 1) naPotezu.style.color = boja1;
  else naPotezu.style.color = boja2;
  igra.className = "igra-" + igracNaPotezu;
}

function pojacajTacku(red, kolona) {
  const x = rub + kolona * razmak;
  const y = rub + red * razmak;
  ctx.fillStyle = "white";
  ctx.beginPath();
  ctx.arc(x, y, razmak / 7, 0, Math.PI * 2);
  ctx.fill();
}

function obojiPotrosene(trouglovi) {
  for (let i = 0; i < brojRedovaTable; i++) {
    for (let j = 0; j < brojKolonaTable; j++) {
      if (
        !tackaSlobodna({ red: i, kolona: j }, trouglovi) &&
        !jeIzbacena({ red: i, kolona: j }, izbaceneTacke)
      ) {
        pojacajTacku(i, j);
      }
    }
  }
}

function odigrajPotez(a, b, c) {
  nacrtajTrougao(a, b, c, bojaIgraca(igracNaPotezu));
  odigraniTrouglovi.push({ a, b, c, igrac: igracNaPotezu });
  obojiPotrosene(odigraniTrouglovi);
  if (igracNaPotezu === 1) igracNaPotezu = 2;
  else igracNaPotezu = 1;
  ispisiIgraca();
  if (
    !postojiPotez(
      brojRedovaTable,
      brojKolonaTable,
      odigraniTrouglovi,
      izbaceneTacke,
    )
  ) {
    igraUToku = false;
    prikazanPotez = odigraniTrouglovi.length;
    if (igracNaPotezu === 1) {
      pobjednik = 2;
      naPotezu.style.color = boja2;
    } else {
      pobjednik = 1;
      naPotezu.style.color = boja1;
    }
    naPotezu.textContent = `Pobjednik je igrač ${pobjednik}`;
    igra.className = "igra-" + pobjednik;
  }
}

posebna.addEventListener("click", function () {
  naPotezu.textContent = "";
  if (!ispravnaTabla()) return;
  izbaceneTacke = [];
  uredjivanje = true;
  igraUToku = false;
  nacrtajTacke(brojRedovaTable, brojKolonaTable);
});

// cisti tablu i sve sto je bilo na njoj
reset.addEventListener("click", function () {
  clearTimeout(timer);
  igraUToku = false;
  uredjivanje = false;
  izbaceneTacke = [];
  izabraneTacke = [];
  odigraniTrouglovi = [];
  prikazanPotez = 0;
  igracNaPotezu = 1;
  naPotezu.textContent = "";
  pregled.textContent = "";
  igra.className = "";
  if (!ispravnaTabla()) return;
  nacrtajTacke(brojRedovaTable, brojKolonaTable);
});

function prikaziPoteze(n) {
  nacrtajTacke(brojRedovaTable, brojKolonaTable);
  const dio = odigraniTrouglovi.slice(0, n);
  for (const trougao of dio) {
    nacrtajTrougao(trougao.a, trougao.b, trougao.c, bojaIgraca(trougao.igrac));
  }
  obojiPotrosene(dio);
}

prviPotez.addEventListener("click", function () {
  if (igraUToku || uredjivanje || odigraniTrouglovi.length === 0) return;
  prikazanPotez = 1;
  prikaziPoteze(prikazanPotez);
  pregled.textContent = `Potez ${prikazanPotez} od ${odigraniTrouglovi.length}`;
});

prethodni.addEventListener("click", function () {
  if (igraUToku || uredjivanje || prikazanPotez === 0) return;
  prikazanPotez--;
  prikaziPoteze(prikazanPotez);
  pregled.textContent = `Potez ${prikazanPotez} od ${odigraniTrouglovi.length}`;
});

sljedeci.addEventListener("click", function () {
  if (igraUToku || uredjivanje || prikazanPotez === odigraniTrouglovi.length)
    return;
  prikazanPotez++;
  prikaziPoteze(prikazanPotez);
  pregled.textContent = `Potez ${prikazanPotez} od ${odigraniTrouglovi.length}`;
});

function vrstaNaPotezu() {
  if (igracNaPotezu === 1) return vrstaIgrac1;
  else return vrstaIgrac2;
}

function potezRacunara() {
  if (!igraUToku || vrstaNaPotezu() === "covjek") return;
  let potez;
  if (vrstaNaPotezu() === "ai") {
    potez = najboljiPotez(
      brojRedovaTable,
      brojKolonaTable,
      odigraniTrouglovi,
      izbaceneTacke,
    );
  } else {
    potez = slucajniPotez(
      brojRedovaTable,
      brojKolonaTable,
      odigraniTrouglovi,
      izbaceneTacke,
    );
  }
  odigrajPotez(potez.a, potez.b, potez.c);
  timer = setTimeout(potezRacunara, 500);
}

// vraca listu tacaka bez tacke t
function vratiTacku(t, tacke) {
  let lista = [];
  for (const tacka of tacke) {
    if (tacka.red !== t.red || tacka.kolona !== t.kolona) lista.push(tacka);
  }
  return lista;
}

nacrtajTacke(Number(brojRedova.value), Number(brojKolona.value));
