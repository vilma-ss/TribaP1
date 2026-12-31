# Izjava o upotrebi alata vještačke inteligencije

U izradi projekta koristila sam alat Claude (Anthropic) za kod, izgled, mjerenja i tekst. Svaki dio projekta provjeren je s moje strane.

## Podjela rada

| Dio                                                                                      | Claude                                                                                  | Ja                                                                    |
| ---------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Kod igre, igrača i eksperimenata                                                         | objašnjenja, skice funkcija s prazninama, pregled i ispravke                            | pisanje koda i odluke                                                 |
| Izgled stranica                                                                          | HTML raspored, CSS i kod za crtanje table, po uzoru na Graph Page                       | izbor uzora i raspored dijelova                                       |
| Dorade poslije povratnih informacija (reset, označena tačka, linija, prikaz na telefonu) | kod                                                                                     | prikupljanje povratnih informacija, ugradnja i provjera               |
| Generator slučajnih brojeva                                                              | prijedlog splitmix32 (kod je od korisnika bryc)                                         | izbor između više generatora                                          |
| Granice pretrage                                                                         | prijedlog vrijednosti i probna mjerenja                                                 | ugradnja i eksperimenti                                               |
| Strategija ogledala                                                                      | nagovještaj o ogledalu i objašnjenje zašto radi                                         | isprobavanje širokog trougla, uočavanje zašto gubi, uski trougao, kod |
| Mjerenje brzine jezika                                                                   | skripte u folderu `mjerenje`                                                            | mjerenje na svom računaru i izbor jezika                              |
| Analiza poraza                                                                           | ideja i skice                                                                           | kod stranice za analizu                                               |
| Seminarski rad i README                                                                  | nacrt teksta na osnovu mog dnevnika, koda i rezultata, te pregled i ispravke mog teksta | pisanje seminarskog, pregled i prepravke                              |

## Šta sam promijenila ili odbacila

- Prvi repozitorij, koji je Claude ispunio gotovim rješenjima, nisam koristila. Napravila sam novi, u kojem kod pišem sama.
- Prvi prijedlog izgleda sam odbila i izabrala drugi uzor. Tražila sam i da pregled poteza bude lijevo i da se doda dugme za prvi potez.
- Anonimne funkcije zamijenila sam imenovanim, osim u event listenerima, da bih kod lakše razumjela i objasnila.
- Gotove fajlove za analizu poraza nisam uzela, nego sam ih napisala sama uz skice.
- U uslov za strategiju ogledala dodala sam provjeru da nijedna dimenzija nije 1, jer tada nema nijednog trougla.
