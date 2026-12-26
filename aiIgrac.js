let pregledano = 0;

function minmax(potezi, alfa = -1, beta = 1)
{
    pregledano++;
    let potezi = sviDozvoljeniPotezi(redovi, kolone, odigrani, izbacene);
    if (potezi.length === 0) return -1;
    let najVrijednost = -1;
    for (const potez of potezi) {
        const ostali = potezi.filter(p => !trougloviSeDodiruju(p, potez));
        const vrijednost = -minmax(ostali, -beta, -alfa);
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
    let potezi = sviDozvoljeniPotezi(redovi, kolone, odigrani, izbacene);
    if (potezi.length === 0) return null;
    let najVrijednost = -Infinity;
    let najPotez = null;
    for (const potez of potezi) {
        const ostali = potezi.filter(p => !trougloviSeDodiruju(p, potez));
        const vrijednost = -minmax(ostali);
        if (vrijednost > najVrijednost) {
            najVrijednost = vrijednost;
            najPotez = potez;
        }
        if (najVrijednost === 1) break;
    }
    return najPotez;
}