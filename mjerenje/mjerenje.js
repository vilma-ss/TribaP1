// Mjerenje brzine pravila igre. Napravio Claude, mjeri funkcije iz pravilaIgre.js.
const dugme = document.getElementById("pokretanje");
const napredak = document.getElementById("napredak");
const ispis = document.getElementById("ispis");

// Partija dva slučajna igrača. Ovo se ne mjeri, služi samo kao ulaz.
function napraviPartiju(dimenzija, seed) {
  postaviSeed(seed);
  let odigrani = [];
  let potez = slucajniPotez(dimenzija, dimenzija, odigrani);
  while (potez !== null) {
    odigrani.push(potez);
    potez = slucajniPotez(dimenzija, dimenzija, odigrani);
  }
  return odigrani;
}

function napraviPartije(dimenzija, broj) {
  let partije = [];
  for (let seed = 1; seed <= broj; seed++)
    partije.push(napraviPartiju(dimenzija, seed));
  return partije;
}

// Posao 1: svi dozvoljeni potezi na praznoj tabli. Vraća njihov broj.
function nabrajanje(dimenzija) {
  return sviDozvoljeniPotezi(dimenzija, dimenzija, []).length;
}

// Posao 2: ponovo odigra zapisane partije i poslije svakog poteza
// provjeri ima li ih još, kao i aplikacija. Vraća ukupan broj poteza.
function odigrajPartije(dimenzija, partije) {
  let brojPoteza = 0;
  for (const partija of partije) {
    let odigrani = [];
    for (const potez of partija) {
      if (suKolinearne(potez.a, potez.b, potez.c)) return -1;
      if (jedanDodirujeDrugi(potez, odigrani)) return -1;
      odigrani.push(potez);
      brojPoteza++;
      postojiPotez(dimenzija, dimenzija, odigrani);
    }
  }
  return brojPoteza;
}

function poredi(x, y) {
  return x - y;
}

function medijan(vremena) {
  vremena.sort(poredi);
  return vremena[Math.floor(vremena.length / 2)];
}

function dodajRed(posao, provjera, vremena) {
  const red = document.createElement("tr");
  for (const tekst of [posao, provjera, medijan(vremena).toFixed(1) + " ms"]) {
    const celija = document.createElement("td");
    celija.textContent = tekst;
    red.appendChild(celija);
  }
  ispis.appendChild(red);
}

function izmjeriNabrajanje(dimenzija, brojPonavljanja) {
  let vremena = [];
  let provjera;
  for (let i = 0; i < brojPonavljanja; i++) {
    const pocetak = performance.now();
    provjera = nabrajanje(dimenzija);
    vremena.push(performance.now() - pocetak);
  }
  dodajRed("Svi potezi, " + dimenzija + " × " + dimenzija, provjera, vremena);
}

function izmjeriPartije(dimenzija, broj, brojPonavljanja) {
  const partije = napraviPartije(dimenzija, broj);
  let vremena = [];
  let provjera;
  for (let i = 0; i < brojPonavljanja; i++) {
    const pocetak = performance.now();
    provjera = odigrajPartije(dimenzija, partije);
    vremena.push(performance.now() - pocetak);
  }
  dodajRed(
    broj + " partija, " + dimenzija + " × " + dimenzija,
    provjera,
    vremena,
  );
}

function izmjeri() {
  izmjeriNabrajanje(10, 7);
  izmjeriPartije(10, 10, 7);
  izmjeriPartije(20, 1, 3); // samo 3 puta, jer Pythonu jedna traje oko 5 s
  napredak.textContent = navigator.userAgent;
  dugme.disabled = false;
}

dugme.addEventListener("click", function () {
  ispis.textContent = "";
  napredak.textContent = "Mjerim, sačekaj...";
  dugme.disabled = true;
  setTimeout(izmjeri, 100);
});
