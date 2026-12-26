let pregledano = 0;

function minmax(redovi, kolone, odigrani, izbacene = [], alfa = -1, beta = 1)
{
    pregledano++;
    let potezi = sviDozvoljeniPotezi(redovi, kolone, odigrani, izbacene);
    if (potezi.length === 0) return -1;
    let najVrijednost = -1;
    for (const potez of potezi) {
        odigrani.push(potez);
        const vrijednost = -minmax(redovi, kolone, odigrani, izbacene, -alfa, -beta);
        odigrani.pop();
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
        odigrani.push(potez);
        const vrijednost = -minmax(redovi, kolone, odigrani, izbacene);
        odigrani.pop();
        if (vrijednost > najVrijednost) {
            najVrijednost = vrijednost;
            najPotez = potez;
        }
        if (najVrijednost === 1) break;
    }
    return najPotez;
}