function orijentacija(a, b, c) {
  const kb = b.kolona - a.kolona;
  const rb = b.red - a.red;
  const kc = c.kolona - a.kolona;
  const rc = c.red - a.red;
  return kb * rc - kc * rb;
}

function suKolinearne(a, b, c) {
  return orijentacija(a, b, c) === 0;
}

function dodirujuSe(p, q, r, s) {
  const pqr = orijentacija(p, q, r);
  const pqs = orijentacija(p, q, s);
  const pq = pqr * pqs;
  const rsq = orijentacija(r, s, q);
  const rsp = orijentacija(r, s, p);
  const rs = rsq * rsp;
  if (pq > 0 || rs > 0) return false;
  else return true;
}
