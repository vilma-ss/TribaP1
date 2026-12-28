let pregledano = 0;
let dodir = [];
const maxTacaka = 60;
const maxPoteza = 100;
const dubina = 4;

function minmax(potezi, dubina, alfa = -1, beta = 1)
{
    pregledano++;
    if (potezi.length === 0) return -1;
    if (dubina === 0) return 0;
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
    const brojevi = potezi.map((p,i) => i);
    let najVrijednost = -Infinity;
    let najPotez = null;
    for (const potez of brojevi) {
        const ostali = brojevi.filter(p => !dodir[potez][p]);
        const vrijednost = -minmax(ostali, 4);
        if (vrijednost > najVrijednost) {
            najVrijednost = vrijednost;
            najPotez = potezi[potez];
        }
        if (najVrijednost === 1) break;
    }
    return najPotez;
}

function tabelaDodira(svi) {
    let tabela = [];
    for (let i = 0; i < svi.length; i++) {
        let red = [];
        for (let j=0; j < svi.length; j++) {
            red.push(trougloviSeDodiruju(svi[i], svi[j]));
        }
        tabela.push(red);
    }
    return tabela;
}
