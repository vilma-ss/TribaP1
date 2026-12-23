// preuzet kod sa GitHuba (user bryc) za generator pseudo-slucajnih brojeva
function splitmix32(a) {
  return function () {
    a |= 0;
    a = (a + 0x9e3779b9) | 0;
    var t = a ^ (a >>> 16);
    t = Math.imul(t, 0x21f0aaad);
    t = t ^ (t >>> 15);
    t = Math.imul(t, 0x735a2d97);
    return ((t = t ^ (t >>> 15)) >>> 0) / 4294967296;
  };
}
let slucajanBroj = splitmix32(1);

function postaviSeed(seed) {
  slucajanBroj = splitmix32(seed);
}

postaviSeed(1);
console.log(slucajanBroj);
console.log(slucajanBroj);
console.log(slucajanBroj);
