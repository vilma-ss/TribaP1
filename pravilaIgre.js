function orijentacija(a, b, c)
{
  const kb = b.kolona - a.kolona;
  const rb = b.red - a.red;
  const kc = c.kolona - a.kolona;
  const rc = c.red - a.red;
  return kb * rc - kc * rb;
}

function suKolinearne(a, b, c)
{
  return orijentacija(a, b, c) === 0;
}

function straniceSeDodiruju(p, q, r, s)
{
  const pqr = orijentacija(p, q, r);
  const pqs = orijentacija(p, q, s);
  const pq = pqr * pqs;
  const rsq = orijentacija(r, s, q);
  const rsp = orijentacija(r, s, p);
  const rs = rsq * rsp;
  if (pq > 0 || rs > 0) return false;
  if (Math.max(p.kolona, q.kolona) < Math.min(r.kolona, s.kolona)) return false;
  if (Math.max(r.kolona, s.kolona) < Math.min(p.kolona, q.kolona)) return false;
  if (Math.max(p.red, q.red) < Math.min(r.red, s.red)) return false;
  if (Math.max(r.red, s.red) < Math.min(p.red, q.red)) return false;
  else return true;
}

function stranice(t)
{
  return [
    [t.a, t.b],
    [t.b, t.c],
    [t.c, t.a],
  ];
}

function trougloviSeDodiruju(t1, t2)
{
  const stranicePrvog = stranice(t1);
  const straniceDrugog = stranice(t2);
  for (const s1 of stranicePrvog) {
    for (const s2 of straniceDrugog) {
      if (straniceSeDodiruju(s1[0], s1[1], s2[0], s2[1])) return true;
    }
  }
  return false;
}

function jedanDodirujeDrugi(novi, odigrani)
{
  for (const trougao of odigrani) {
    if (trougloviSeDodiruju(novi, trougao)) return true;
  }
  return false;
}

function tackaSlobodna(t, odigrani)
{
  for (const trougao of odigrani) {
    for (const stranica of stranice(trougao)) {
      if (straniceSeDodiruju(t, t, stranica[0], stranica[1])) return false;
    }
  }
  return true;
}

function slobodneTacke(redovi, kolone, odigrani, izbacene = [])
{
  let slobodne = [];
  for (let i = 0; i < redovi; i++) {
    for (let j = 0; j < kolone; j++) {
      let trenutna = { red: i, kolona: j };
      if (tackaSlobodna(trenutna, odigrani) && !jeIzbacena(trenutna, izbacene)) slobodne.push(trenutna);
    }
  }
  return slobodne;
}

function postojiPotez(redovi, kolone, odigrani, izbacene = [])
{
  let slobodne = slobodneTacke(redovi, kolone, odigrani, izbacene);
  for (let i = 0; i < slobodne.length; i++) {
    for (let j = i + 1; j < slobodne.length; j++) {
      for (let k = j + 1; k < slobodne.length; k++) {
        let a = slobodne[i];
        let b = slobodne[j];
        let c = slobodne[k];
        if (
          !suKolinearne(a, b, c) &&
          !jedanDodirujeDrugi({ a, b, c }, odigrani)
        )
          return true;
      }
    }
  }
  return false;
}

function sviDozvoljeniPotezi(redovi, kolone, odigrani, izbacene = [])
{
  let potezi = [];
  let slobodne = slobodneTacke(redovi, kolone, odigrani, izbacene);
  for (let i = 0; i < slobodne.length; i++) {
    for (let j = i + 1; j < slobodne.length; j++) {
      for (let k = j + 1; k < slobodne.length; k++) {
        let a = slobodne[i];
        let b = slobodne[j];
        let c = slobodne[k];
        if (
          !suKolinearne(a, b, c) &&
          !jedanDodirujeDrugi({ a, b, c }, odigrani)
        )
          potezi.push({ a, b, c });
      }
    }
  }
  return potezi;
}

function jeIzbacena(t, izbacene)
{
  for (let tacka of izbacene) {
    if (tacka.red === t.red && tacka.kolona === t.kolona) return true;
  }
  return false;
}

