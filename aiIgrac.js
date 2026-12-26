let pregledano = 0;

function minmax(potezi, dubina, alfa = -1, beta = 1)
{
    pregledano++;
    if (potezi.length === 0) return -1;
    if (dubina === 0) return 0;
    let najVrijednost = -1;
    for (const potez of potezi) {
        const ostali = potezi.filter(p => !trougloviSeDodiruju(p, potez));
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
    if (slobodneTacke(redovi, kolone, odigrani, izbacene).length > 60) {
        return slucajniPotez(redovi, kolone, odigrani, izbacene);
    }
    let potezi = sviDozvoljeniPotezi(redovi, kolone, odigrani, izbacene);
    if (potezi.length === 0) return null;
    if (potezi.length > 100) {
        return slucajniPotez(redovi, kolone, odigrani, izbacene);
    }
    let najVrijednost = -Infinity;
    let najPotez = null;
    for (const potez of potezi) {
        const ostali = potezi.filter(p => !trougloviSeDodiruju(p, potez));
        const vrijednost = -minmax(ostali, 4);
        if (vrijednost > najVrijednost) {
            najVrijednost = vrijednost;
            najPotez = potez;
        }
        if (najVrijednost === 1) break;
    }
    return najPotez;
}