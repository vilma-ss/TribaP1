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
  if (Math.max(p.kolona, q.kolona) < Math.min(r.kolona, s.kolona)) return false;
  if (Math.max(r.kolona, s.kolona) < Math.min(p.kolona, q.kolona)) return false;
  if (Math.max(p.red, q.red) < Math.min(r.red, s.red)) return false;
  if (Math.max(p.red, q.red) < Math.min(r.red, s.red)) return false;
  else return true;
}
