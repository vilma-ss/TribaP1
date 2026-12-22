function kolinearnost(a, b, c) {
  const kb = b.kolona - a.kolona;
  const rb = b.red - a.red;
  const kc = c.kolona - a.kolona;
  const rc = c.red - a.red;
  return kb * rc - kc * rb;
}
