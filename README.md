# TribaP1

Igra Triba u pregledniku. Dva igrača naizmjenično spajaju tri slobodne tačke u trougao. Tačke ne smiju biti na istoj pravoj, a novi trougao ne smije dodirivati nijedan ranije nacrtani. Ko ne može odigrati potez, gubi.

Svaki od dva igrača može biti čovjek, slučajni igrač ili AI igrač.

## Pokretanje

Ništa ne treba instalirati. Preuzmi repozitorij i dvoklikom otvori `index.html`. Igra je isprobana u Firefoxu.

## Stranice

| Fajl                     | Čemu služi                                   |
| ------------------------ | -------------------------------------------- |
| `index.html`             | igra, posebna ploča i pregled poteza         |
| `eksperimenti.html`      | više partija AI igrača protiv slučajnog      |
| `analiza.html`           | u kojem trenutku je AI igrač izgubio partiju |
| `mjerenje/mjerenje.html` | poređenje brzine JavaScripta i Pythona       |

## Kako ponoviti rezultate

Isti seed uvijek daje istu partiju. Partija broj 1 koristi upisani seed, a svaka sljedeća za jedan veći. Kod neparnog seeda prvi igra AI, a kod parnog slučajni igrač.

1. **AI protiv slučajnog igrača:** otvori `eksperimenti.html`, upiši dimenzije, 1000 partija i seed 1. Prozor treba ostati vidljiv, jer preglednik usporava skrivene kartice.
2. **Table s neparnom dimenzijom:** ista stranica, table 3 × 5, 4 × 5, 5 × 5, 5 × 6, 7 × 7, 7 × 10 i 9 × 9, po 200 partija, seed 1. Tabla 19 × 20: 20 partija, seed 1. Za kolonu „bez strategije“ treba preuzeti stariju verziju koda, commit `ed1f508` (na GitHubu: Commits, zatim „Browse the repository at this point“). AI protiv AI pokreće se na stranici `index.html`, sa seedom od 1 do 5.
3. **Broj pozicija s alfa-beta odsijecanjem i bez njega:** otvori `eksperimenti.html`, zatim konzolu preglednika, i upiši npr. `usporediPozicije(3, 3)`.
4. **Analiza poraza:** u `analiza.html` prepiši seedove izgubljenih partija iz eksperimenta.
5. **Brzina jezika:** pokreni `python3 mjerenje/mjerenje.py`, pa otvori `mjerenje/mjerenje.html` i klikni „Pokreni“.

## Kod

| Fajl                            | Sadržaj                                                          |
| ------------------------------- | ---------------------------------------------------------------- |
| `pravilaIgre.js`                | pravila: dodir trouglova, slobodne tačke, dozvoljeni potezi      |
| `slucajniIgrac.js`              | generator slučajnih brojeva sa seedom i slučajni igrač           |
| `aiIgrac.js`                    | AI igrač: minimax s alfa-beta odsijecanjem i strategija ogledala |
| `aplikacija.js`                 | crtanje table i tok igre                                         |
| `eksperimenti.js`, `analiza.js` | kod istoimenih stranica                                          |

Tok rada je u `DNEVNIK.md`, a izvori u seminarskom radu. Izjava o upotrebi AI alata je u `IZJAVA_AI.md`.
