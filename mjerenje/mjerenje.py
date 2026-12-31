# Funkcije su prepisane jedna po jedna iz pravilaIgre.js i slucajniIgrac.js.
# Pokretanje: python3 mjerenje.py
import json
import math
import platform
import time
from pathlib import Path
 
rezultati = []
 
 
# ---------- pravilaIgre.js ----------
 
def orijentacija(a, b, c):
    kb = b["kolona"] - a["kolona"]
    rb = b["red"] - a["red"]
    kc = c["kolona"] - a["kolona"]
    rc = c["red"] - a["red"]
    return kb * rc - kc * rb
 
 
def su_kolinearne(a, b, c):
    return orijentacija(a, b, c) == 0
 
 
def stranice_se_dodiruju(p, q, r, s):
    pqr = orijentacija(p, q, r)
    pqs = orijentacija(p, q, s)
    pq = pqr * pqs
    rsq = orijentacija(r, s, q)
    rsp = orijentacija(r, s, p)
    rs = rsq * rsp
    if pq > 0 or rs > 0:
        return False
    if max(p["kolona"], q["kolona"]) < min(r["kolona"], s["kolona"]):
        return False
    if max(r["kolona"], s["kolona"]) < min(p["kolona"], q["kolona"]):
        return False
    if max(p["red"], q["red"]) < min(r["red"], s["red"]):
        return False
    if max(r["red"], s["red"]) < min(p["red"], q["red"]):
        return False
    return True
 
 
def stranice(t):
    return [[t["a"], t["b"]], [t["b"], t["c"]], [t["c"], t["a"]]]
 
 
def trouglovi_se_dodiruju(t1, t2):
    stranice_prvog = stranice(t1)
    stranice_drugog = stranice(t2)
    for s1 in stranice_prvog:
        for s2 in stranice_drugog:
            if stranice_se_dodiruju(s1[0], s1[1], s2[0], s2[1]):
                return True
    return False
 
 
def jedan_dodiruje_drugi(novi, odigrani):
    for trougao in odigrani:
        if trouglovi_se_dodiruju(novi, trougao):
            return True
    return False
 
 
def tacka_slobodna(t, odigrani):
    for trougao in odigrani:
        for stranica in stranice(trougao):
            if stranice_se_dodiruju(t, t, stranica[0], stranica[1]):
                return False
    return True
 
 
def je_izbacena(t, izbacene):
    for tacka in izbacene:
        if tacka["red"] == t["red"] and tacka["kolona"] == t["kolona"]:
            return True
    return False
 
 
def slobodne_tacke(redovi, kolone, odigrani, izbacene=()):
    slobodne = []
    for i in range(redovi):
        for j in range(kolone):
            trenutna = {"red": i, "kolona": j}
            if tacka_slobodna(trenutna, odigrani) and not je_izbacena(trenutna, izbacene):
                slobodne.append(trenutna)
    return slobodne
 
 
def postoji_potez(redovi, kolone, odigrani, izbacene=()):
    slobodne = slobodne_tacke(redovi, kolone, odigrani, izbacene)
    n = len(slobodne)
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                a = slobodne[i]
                b = slobodne[j]
                c = slobodne[k]
                if not su_kolinearne(a, b, c) and not jedan_dodiruje_drugi({"a": a, "b": b, "c": c}, odigrani):
                    return True
    return False
 
 
def svi_dozvoljeni_potezi(redovi, kolone, odigrani, izbacene=()):
    potezi = []
    slobodne = slobodne_tacke(redovi, kolone, odigrani, izbacene)
    n = len(slobodne)
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                a = slobodne[i]
                b = slobodne[j]
                c = slobodne[k]
                if not su_kolinearne(a, b, c) and not jedan_dodiruje_drugi({"a": a, "b": b, "c": c}, odigrani):
                    potezi.append({"a": a, "b": b, "c": c})
    return potezi
 
 
# ---------- slucajniIgrac.js ----------
# Isti generator (splitmix32, korisnik bryc), da partije budu iste kao u pregledniku.
# "& M" ostavlja 32 bita, što JavaScript radi sam.
 
M = 0xFFFFFFFF
stanje = 0
 
 
def postavi_seed(seed):
    global stanje
    stanje = seed & M
 
 
def slucajan_broj():
    global stanje
    stanje = (stanje + 0x9E3779B9) & M
    t = stanje ^ (stanje >> 16)
    t = (t * 0x21F0AAAD) & M
    t = t ^ (t >> 15)
    t = (t * 0x735A2D97) & M
    t = t ^ (t >> 15)
    return t / 4294967296
 
 
def slucajni_potez(redovi, kolone, odigrani):
    slobodne = slobodne_tacke(redovi, kolone, odigrani)
    if len(slobodne) < 3:
        return None
    for _ in range(10000):
        a = slobodne[math.floor(slucajan_broj() * len(slobodne))]
        b = slobodne[math.floor(slucajan_broj() * len(slobodne))]
        c = slobodne[math.floor(slucajan_broj() * len(slobodne))]
        if not su_kolinearne(a, b, c) and not jedan_dodiruje_drugi({"a": a, "b": b, "c": c}, odigrani):
            return {"a": a, "b": b, "c": c}
    svi = svi_dozvoljeni_potezi(redovi, kolone, odigrani)
    if len(svi) == 0:
        return None
    return svi[math.floor(slucajan_broj() * len(svi))]
 
 
# ---------- mjerenje.js ----------
 
def napravi_partiju(dimenzija, seed):
    postavi_seed(seed)
    odigrani = []
    potez = slucajni_potez(dimenzija, dimenzija, odigrani)
    while potez is not None:
        odigrani.append(potez)
        potez = slucajni_potez(dimenzija, dimenzija, odigrani)
    return odigrani
 
 
def napravi_partije(dimenzija, broj):
    partije = []
    for seed in range(1, broj + 1):
        partije.append(napravi_partiju(dimenzija, seed))
    return partije
 
 
def nabrajanje(dimenzija):
    return len(svi_dozvoljeni_potezi(dimenzija, dimenzija, []))
 
 
def odigraj_partije(dimenzija, partije):
    broj_poteza = 0
    for partija in partije:
        odigrani = []
        for potez in partija:
            if su_kolinearne(potez["a"], potez["b"], potez["c"]):
                return -1
            if jedan_dodiruje_drugi(potez, odigrani):
                return -1
            odigrani.append(potez)
            broj_poteza += 1
            postoji_potez(dimenzija, dimenzija, odigrani)
    return broj_poteza
 
 
def medijan(vremena):
    vremena.sort()
    return vremena[len(vremena) // 2]
 
 
def ispisi(posao, broj_poteza, vremena):
    vrijeme = medijan(vremena)
    print(f"{posao}: {broj_poteza} poteza, {vrijeme:.1f} ms", flush=True)
    rezultati.append({"posao": posao, "brojPoteza": broj_poteza, "vrijeme": vrijeme})
 
 
# Rezultat se čuva kao JavaScript fajl, da ga mjerenje.html može učitati.
def sacuvaj():
    podaci = {"verzija": platform.python_version(), "poslovi": rezultati}
    fajl = Path(__file__).with_name("rezultati-python.js")
    fajl.write_text("const rezultatiPython = " + json.dumps(podaci, indent=4) + ";\n", encoding="utf-8")
    print("Sačuvano u", fajl.name)
 
 
def izmjeri_nabrajanje(dimenzija, broj_ponavljanja):
    vremena = []
    for _ in range(broj_ponavljanja):
        pocetak = time.perf_counter()
        provjera = nabrajanje(dimenzija)
        vremena.append((time.perf_counter() - pocetak) * 1000)
    ispisi(f"Svi potezi, {dimenzija} x {dimenzija}", provjera, vremena)
 
 
def izmjeri_partije(dimenzija, broj, broj_ponavljanja):
    partije = napravi_partije(dimenzija, broj)
    vremena = []
    for _ in range(broj_ponavljanja):
        pocetak = time.perf_counter()
        provjera = odigraj_partije(dimenzija, partije)
        vremena.append((time.perf_counter() - pocetak) * 1000)
    ispisi(f"{broj} partija, {dimenzija} x {dimenzija}", provjera, vremena)
 
 
print("Python", platform.python_version())
izmjeri_nabrajanje(10, 7)
izmjeri_partije(10, 10, 7)
izmjeri_partije(20, 1, 3)  # samo 3 puta, jer jedna traje oko 5 s
sacuvaj()