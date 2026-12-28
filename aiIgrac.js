let pregledano = 0;
let dodir = [];
const maxTacaka = 200;
const maxPoteza = 300;
const maxPozicija = 100000;
function minmax(potezi, dubina, alfa = -1, beta = 1)
{
    pregledano++;
    if (potezi.length === 0) return -1;
    if (dubina === 0 || pregledano > maxPozicija) return 0;
    let najVrijednost = -1;
    for (const potez of potezi) {
        const ostali = potezi.filter(p => !dodir[potez][p]);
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
    if (slobodneTacke(redovi, kolone, odigrani, izbacene).length > maxTacaka) {
        return slucajniPotez(redovi, kolone, odigrani, izbacene);
    }
    let potezi = sviDozvoljeniPotezi(redovi, kolone, odigrani, izbacene);
    if (potezi.length === 0) return null;
    if (potezi.length > maxPoteza) {
        return slucajniPotez(redovi, kolone, odigrani, izbacene);
    }
    dodir = tabelaDodira(potezi);
    const brojevi = potezi.map((p, i) => i);
    pregledano = 0;
    let kandidati = brojevi;
    for (let dubina = 0; pregledano < maxPozicija; dubina++) {
        let nepoznati = [];
        for (const potez of kandidati) {
            const ostali = brojevi.filter(p => !dodir[potez][p]);
            const vrijednost = -minmax(ostali, dubina);
            if (vrijednost === 1) return potezi[potez];
            if (vrijednost === 0) nepoznati.push(nepoznati);
        }
        if (nepoznati.length === 0) return potezi[kandidati][0];
        kandidati = nepoznati;

    }
    return potezi[kandidati[0]];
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
