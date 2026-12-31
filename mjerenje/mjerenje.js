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
function dodajCeliju(red, tekst) {
  const celija = document.createElement("td");

  celija.textContent = tekst;

  red.appendChild(celija);
}
// Python ne može raditi u pregledniku. Zato mjerenje.py sačuva svoje rezultate
// u rezultati-python.js, a ova funkcija ih nađe po nazivu posla.
function pythonRezultat(posao) {
  if (typeof rezultatiPython === "undefined") return null;

  for (const rezultat of rezultatiPython.poslovi) {
    if (rezultat.posao === posao) return rezultat;
  }

  return null;
}
function dodajRed(posao, brojPoteza, vremena) {
  const vrijeme = medijan(vremena);

  const python = pythonRezultat(posao);

  const red = document.createElement("tr");

  dodajCeliju(red, posao);

  dodajCeliju(red, vrijeme.toFixed(1));

  if (python === null) {
    dodajCeliju(red, "nema");

    dodajCeliju(red, "");
  } else {
    dodajCeliju(red, python.vrijeme.toFixed(1));

    // isti broj poteza dokazuje da su oba jezika uradila isti posao

    if (python.brojPoteza !== brojPoteza) dodajCeliju(red, "različit posao");
    else dodajCeliju(red, (python.vrijeme / vrijeme).toFixed(0));
  }

  ispis.appendChild(red);
}
function izmjeriNabrajanje(dimenzija, brojPonavljanja) {
  let vremena = [];

  let brojPoteza;

  for (let i = 0; i < brojPonavljanja; i++) {
    const pocetak = performance.now();

    brojPoteza = nabrajanje(dimenzija);

    vremena.push(performance.now() - pocetak);
  }

  dodajRed("Svi potezi, " + dimenzija + " x " + dimenzija, brojPoteza, vremena);
}
function izmjeriPartije(dimenzija, broj, brojPonavljanja) {
  const partije = napraviPartije(dimenzija, broj);

  let vremena = [];

  let brojPoteza;

  for (let i = 0; i < brojPonavljanja; i++) {
    const pocetak = performance.now();

    brojPoteza = odigrajPartije(dimenzija, partije);

    vremena.push(performance.now() - pocetak);
  }

  dodajRed(
    broj + " partija, " + dimenzija + " x " + dimenzija,
    brojPoteza,
    vremena,
  );
}
function izmjeri() {
  if (
    typeof sviDozvoljeniPotezi === "undefined" ||
    typeof slucajniPotez === "undefined"
  ) {
    napredak.textContent =
      "Nisu učitani pravilaIgre.js i slucajniIgrac.js. Provjeri putanje u mjerenje.html.";

    dugme.disabled = false;

    return;
  }

  izmjeriNabrajanje(10, 7);

  izmjeriPartije(10, 10, 7);

  izmjeriPartije(20, 1, 3); // samo 3 puta, jer Pythonu jedna traje oko 5 s

  napredak.textContent = navigator.userAgent;

  if (typeof rezultatiPython !== "undefined")
    napredak.textContent += ", Python " + rezultatiPython.verzija;

  dugme.disabled = false;
}
dugme.addEventListener("click", function () {
  ispis.textContent = "";

  napredak.textContent = "Mjerim, sačekaj...";

  dugme.disabled = true;

  setTimeout(izmjeri, 100);
});
