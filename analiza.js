let seedovi = [];
let redniBr = 0;
let brPoraza = 0;
let izgubljenoOdmah = 0;
let redovi = document.getElementById("redovi");
let kolone = document.getElementById("kolone");
let unosSeedovi = document.getElementById("seedovi");
let pokretanje = document.getElementById("pokretanje");
let napredak = document.getElementById("napredak");
let ispis = document.getElementById("ispis");

function ocijeniPoziciju(redovi, kolone, odigrani)
{
    if (slobodneTacke(redovi, kolone, odigrani).length > maxTacaka) {
        return "S";
    }
    let potezi = sviDozvoljeniPotezi(redovi, kolone, odigrani);
    if (potezi.length === 0) return "0";
    if (potezi.length > maxPoteza) {
        return "S";
    }
    dodir = tabelaDodira(potezi);
    const brojevi = indeksi(potezi);
    pregledano = 0;
    let kandidati = brojevi;
    for (let dubina = 0; pregledano < maxPozicija; dubina++) {
        let nepoznati = [];
        for (const potez of kandidati) {
            const ostali = preostaliPotezi(brojevi, potez);
            const vrijednost = -minmax(ostali, dubina);
            if (vrijednost === 1) return `P ${potezi.length}`;
            if (vrijednost === 0) nepoznati.push(potez);
        }
        if (nepoznati.length === 0) return `G ${potezi.length}`;
        kandidati = nepoznati;

    }
    return `? ${potezi.length}`;
}

function analizaPartije(redovi, kolone, seed)
{
    postaviSeed(seed);
    let redniBrAI = 2;
    if (seed % 2 === 1) redniBrAI = 1;
    let odigrani = [];
    let naPotezu = 1;
    let oznake = [];
    while (true) {
        let potez;
        if (naPotezu === redniBrAI) {
            oznake.push(ocijeniPoziciju(redovi, kolone, odigrani));
            potez = najboljiPotez(redovi, kolone, odigrani);
        }
        else potez = slucajniPotez(redovi, kolone, odigrani);
        if (potez === null) {
            return oznake;
        }
        odigrani.push(potez);
        if (naPotezu === 1) naPotezu = 2;
        else naPotezu = 1;
    }
}

function procitajSeedove(tekst)
{
    let lista = [];
    for (const dio of tekst.split(",")) {
        if (dio.trim() !== "") lista.push(Number(dio.trim()));
    }
    return lista;
}

function prvaPretraga(oznake)
{
    for (const oznaka of oznake) {
        if (oznaka !== "S") return oznaka;
    }
    return "";
}

function analizaSljedece()
{
    const seed = seedovi[redniBr];
    const oznake = analizaPartije(Number(redovi.value), Number(kolone.value), seed);
    if (oznake[oznake.length - 1] === "0") {
        brPoraza++;
        if (prvaPretraga(oznake)[0] === "G") izgubljenoOdmah++;
    }
    const red = document.createElement("p");
    red.textContent = `Seed ${seed}: ${oznake.join(", ")}`;
    ispis.appendChild(red);
    redniBr++;
    napredak.textContent = `${redniBr} od ${seedovi.length}. Poraza: ${brPoraza}. Izgubljene kod prve pretrage: ${izgubljenoOdmah}`;
    if (redniBr < seedovi.length) setTimeout(analizaSljedece, 0);
    else pokretanje.disabled = false;
}

pokretanje.addEventListener("click", function ()
{
    seedovi = procitajSeedove(unosSeedovi.value);
    if (seedovi.length === 0) return;
    redniBr = 0;
    brPoraza = 0;
    izgubljenoOdmah = 0;
    ispis.textContent = "";
    pokretanje.disabled = true;
    setTimeout(analizaSljedece, 0);

})