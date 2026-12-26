let pregledano = 0;

function minmax(redovi, kolone, odigrani, izbacene = []) {
    pregledano++;
    let potezi = sviDozvoljeniPotezi(redovi, kolone, odigrani, izbacene);
    if (potezi.length === 0) return -1;
    let najbolja = -1;
    for (const potez of potezi) {
        odigrani.push(potez);
        const vrijednost = minmax(redovi, kolone, odigrani, izbacene);
        odigrani.pop(vrijednost);
        if (vrijednost > najbolja) {
            najbolja = vrijednost;
        }
    }
}