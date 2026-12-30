
let redovi, kolone, seed, posljednjiSeed;
let pobjedeAI = [0, 0, 0]; //prvi preskace nulti indeks, AI prvi/drugi igrač
let brOdigranih = [0, 0, 0]; //da se podijele ne prozore
let poraziAI = [];
let najduziPotez = 0;
const pokreni = document.getElementById("pokretanje");
const unosRedova = document.getElementById("redovi");
const unosKolona = document.getElementById("kolone");
const brPartija = document.getElementById("broj-partija");
const unosSeed = document.getElementById("seed");
const napredak = document.getElementById("napredak");
const prviPobjede = document.getElementById("pobjede-prvi");
const drugiPobjede = document.getElementById("pobjede-drugi");
const partijePrvi = document.getElementById("partije-prvi");
const partijeDrugi = document.getElementById("partije-drugi");
const porazi = document.getElementById("porazi");
const postotakPrvi = document.getElementById("postotak-prvi");
const postotakDrugi = document.getElementById("postotak-drugi");

function odigrajPartiju(redovi, kolone, redniBrAI, seed)
{
    postaviSeed(seed);
    let potez;
    let odigrani = [];
    let naPotezu = 1;
    let drugi;
    while (true) {
        if (naPotezu === redniBrAI) {
            const pocetak = performance.now();
            potez = najboljiPotez(redovi, kolone, odigrani);
            const trajanje = performance.now() - pocetak;
            if (trajanje > najduziPotez) najduziPotez = trajanje;
        }
        else {
            potez = slucajniPotez(redovi, kolone, odigrani);
        }
        if (naPotezu === 2) drugi = 1;
        else drugi = 2;
        if (potez === null) return drugi;
        odigrani.push(potez);
        naPotezu = drugi;
    }
}

pokreni.addEventListener("click", function ()
{
    postotakPrvi.textContent = "";
    postotakDrugi.textContent = "";
    najduziPotez = 0;
    pokreni.disabled = true;
    prviPobjede.textContent = "";
    drugiPobjede.textContent = "";
    partijePrvi.textContent = "";
    partijeDrugi.textContent = "";
    porazi.textContent = "";
    seed = Number(unosSeed.value);
    redovi = Number(unosRedova.value);
    kolone = Number(unosKolona.value);
    pobjedeAI = [0, 0, 0]; //prvi preskace nulti indeks, AI prvi/drugi igrač
    brOdigranih = [0, 0, 0]; //da se podijele ne prozore
    poraziAI = [];
    posljednjiSeed = seed + Number(brPartija.value) - 1;
    setTimeout(odigrajSljedecu, 0);
})

function odigrajSljedecu()
{
    let redniBrAI;
    if (seed % 2 === 1) redniBrAI = 1;
    else redniBrAI = 2;
    const pobjednik = odigrajPartiju(redovi, kolone, redniBrAI, seed);
    brOdigranih[redniBrAI]++;
    if (pobjednik === redniBrAI) pobjedeAI[redniBrAI]++;
    else poraziAI.push(seed);
    napredak.textContent = "Seed " + seed + " od " + posljednjiSeed;
    seed++;
    if (seed <= posljednjiSeed) setTimeout(odigrajSljedecu, 0);
    else ispisiRezultat();

}

function ispisiRezultat()
{
    prviPobjede.textContent = pobjedeAI[1];
    drugiPobjede.textContent = pobjedeAI[2];
    partijePrvi.textContent = brOdigranih[1];
    partijeDrugi.textContent = brOdigranih[2];
    postotakPrvi.textContent = postotak(pobjedeAI[1], brOdigranih[1]);
    postotakDrugi.textContent = postotak(pobjedeAI[2], brOdigranih[2]);
    porazi.textContent = "Porazi (" + poraziAI.length + "): " + poraziAI.join(", ");
    porazi.textContent += ". Najduži potez: " + Math.round(najduziPotez) + " ms";
    pokreni.disabled = false;
}

function minmaxBezOdsijecanja(potezi)
{
    pregledano++;
    if (potezi.length === 0) return -1;
    let najVrijednost = -1;
    for (const potez of potezi) {
        const ostali = preostaliPotezi(potezi, potez);
        const vrijednost = -minmaxBezOdsijecanja(ostali);
        if (vrijednost > najVrijednost) {
            najVrijednost = vrijednost;
        }
    }
    return najVrijednost;
}
function usporediPozicije(redovi, kolone)
{
    const svi = sviDozvoljeniPotezi(redovi, kolone, []);
    dodir = tabelaDodira(svi);
    const brojevi = indeksi(svi);
    pregledano = 0;
    const rezultatSa = minmax(brojevi, 100);
    const pozicijaSa = pregledano;

    pregledano = 0;
    const rezultatBez = minmaxBezOdsijecanja(brojevi);
    const pozicijaBez = pregledano;
    console.log(`${redovi} x ${kolone}, sa: ${rezultatSa}, ${pozicijaSa}, bez: ${rezultatBez}, ${pozicijaBez}`);
}

function postotak(pobjede, partije)
{
    if (partije === 0) return "";
    return (100 * pobjede / partije).toFixed(1) + " %";
}