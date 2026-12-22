function kolinearnost(a, b, c) {
  kb = b.kolona - a.kolona;
  rb = b.red - a.red;
  kc = c.kolona - a.kolona;
  rc = c.red - a.red;
  return kb * rc - kc * rb;
}
