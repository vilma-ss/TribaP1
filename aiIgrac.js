let pregledano = 0;
let dodir = [];
const maxTacaka = 200;
const maxPoteza = 600;
const maxPozicija = 100000;
function minmax(potezi, dubina, alfa = -1, beta = 1)
{
    pregledano++;
    if (potezi.length === 0) return -1;
    if (dubina === 0 || pregledano > maxPozicija) return 0;
    let najVrijednost = -1;
    for (const potez of potezi) {
        const ostali = preostaliPotezi(potezi, potez);
        const vrijednost = -minmax(ostali, dubina - 1, -beta, -alfa);
        if (vrijednost > najVrijednost) {
            najVrijednost = vrijednost;
        }
        if (najVrijednost > alfa) alfa = najVrijednost;
        if (alfa >= beta) break;
    }
    return najVrijednost;
}

function najboljiPotez(redovi, kolone, odigrani, izbacene = [])
{
    const neparnaDim = (kolone % 2 === 1 || redovi % 2 === 1) && kolone !== 1 && redovi !== 1;
    if (neparnaDim && izbacene.length === 0 && odigrani.length % 2 === 0) {
        return potezOgledala(redovi, kolone, odigrani);
    }
    if (slobodneTacke(redovi, kolone, odigrani, izbacene).length > maxTacaka) {
        return slucajniPotez(redovi, kolone, odigrani, izbacene);
    }
    let potezi = sviDozvoljeniPotezi(redovi, kolone, odigrani, izbacene);
    if (potezi.length === 0) return null;
    if (potezi.length > maxPoteza) {
        return slucajniPotez(redovi, kolone, odigrani, izbacene);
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
            if (vrijednost === 1) return potezi[potez];
            if (vrijednost === 0) nepoznati.push(potez);
        }
        if (nepoznati.length === 0) return potezi[sNajvisePoteza(kandidati, brojevi)];
        kandidati = nepoznati;

    }
    return potezi[sNajvisePoteza(kandidati, brojevi)];
}

function tabelaDodira(svi)
{
    let tabela = [];
    for (let i = 0; i < svi.length; i++) {
        let red = [];
        for (let j = 0; j < svi.length; j++) {
            red.push(trougloviSeDodiruju(svi[i], svi[j]));
        }
        tabela.push(red);
    }
    return tabela;
}

function preostaliPotezi(potezi, potez)
{
    let lista = [];
    for (const p of potezi) {
        if (!dodir[potez][p]) lista.push(p);
    }
    return lista;
}

function indeksi(potezi)
{
    let lista = [];
    for (let i = 0; i < potezi.length; i++) {
        lista.push(i);
    }
    return lista;
}

function sNajvisePoteza(kandidati, brojevi)
{
    let najbolji = kandidati[0];
    let najvise = -1;
    for (const potez of kandidati) {
        const koliko = preostaliPotezi(brojevi, potez).length;
        if (koliko > najvise) {
            najvise = koliko;
            najbolji = potez;
        }
    }
    return najbolji;
}

function tackaUOgledalu(t, redovi, kolone)
{
    if (kolone % 2 === 1) {
        return { red: t.red, kolona: kolone - 1 - t.kolona };
    }
    return { red: redovi - 1 - t.red, kolona: t.kolona };
}

function prviPotezOgledala(redovi, kolone)
{
    if (kolone % 2 === 1) {
        const sredina = (kolone - 1) / 2;
        return {
            a: { red: 0, kolona: sredina },
            b: { red: redovi - 1, kolona: sredina - 1 },
            c: { red: redovi - 1, kolona: sredina + 1 }
        };
    }
    const sredina = (redovi - 1) / 2;
    return {
        a: { red: sredina, kolona: 0 },
        b: { red: sredina - 1, kolona: kolone - 1 },
        c: { red: sredina + 1, kolona: kolone - 1 }
    };
}

function potezOgledala(redovi, kolone, odigrani)
{
    if (odigrani.length === 0) return prviPotezOgledala(redovi, kolone);
    const zadnji = odigrani[odigrani.length - 1];
    return {
        a: tackaUOgledalu(zadnji.a, redovi, kolone),
        b: tackaUOgledalu(zadnji.b, redovi, kolone),
        c: tackaUOgledalu(zadnji.c, redovi, kolone)
    };
}