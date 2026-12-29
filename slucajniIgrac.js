// preuzet kod sa GitHuba (user bryc) za generator pseudo-slucajnih brojeva
// https://github.com/bryc/code/blob/master/jshash/PRNGs.md
function splitmix32(a)
{
  function sljBroj()
  {
    a |= 0;
    a = (a + 0x9e3779b9) | 0;
    var t = a ^ (a >>> 16);
    t = Math.imul(t, 0x21f0aaad);
    t = t ^ (t >>> 15);
    t = Math.imul(t, 0x735a2d97);
    return ((t = t ^ (t >>> 15)) >>> 0) / 4294967296;
  }
  return sljBroj;
}
let slucajanBroj = splitmix32(1);

function postaviSeed(seed)
{
  slucajanBroj = splitmix32(seed);
}

function slucajniPotez(redovi, kolone, odigrani, izbacene = [])
{
  let slobodne = slobodneTacke(redovi, kolone, odigrani, izbacene);
  if (slobodne.length < 3) return null;
  for (let i = 0; i < 10000; i++) {
    let a = slobodne[Math.floor(slucajanBroj() * slobodne.length)];
    let b = slobodne[Math.floor(slucajanBroj() * slobodne.length)];
    let c = slobodne[Math.floor(slucajanBroj() * slobodne.length)];
    if (!suKolinearne(a, b, c) && !jedanDodirujeDrugi({ a, b, c }, odigrani))
      return { a, b, c };
  }
  let svi = sviDozvoljeniPotezi(redovi, kolone, odigrani, izbacene);
  if (svi.length === 0) return null;
  return svi[Math.floor(slucajanBroj() * svi.length)];
}
