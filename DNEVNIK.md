21.12.2026.
Kreiran novi repozitorij kako bih sama napisala kod uz pomoć Clauda, prvi je on napunio rješenjima sto mi nije bio cilj. Ostao je aktivan i ispunjen za potrebe poređenja.
Za projekat sam se odlučila za igricu Triba.
Kao programski jezik za izvedbu igrice odabrala sam JavaScript. Razlog za to je brzina: mjerenja koja je proveo Claude nad generisanim kodovima napisanim u Pythonu i JavaScriptu pokazala su da je program napisan u JS i testiran u Node.js 7 do 20 puta brži, u zavisnosti od količine računanja. Razlog zato je JIT (Just-In-Time compiler) koji browser koristi pri pokretanju JS koda. Pronašla sam i verzije Pythona koje koriste JIT, međutim one zahtijevaju dodatnu instalaciju. Također, bile bi potrebne biblioteke za grafiku (tkinter ili pygame). U JS se to lako rješava sa HTML i CSS fajlovima. Također trenutno slušam i predemt Web programiranje pa mi je taj način "svjež". Kroz taj predmet prošli smo i canvas pa mi savršeno odgovara za rad s igricom. Opcija je bila i SVG, ali s canvasom sam bolje upoznata.
Pocela sam brainstormingom i skicom projekta, sta on sve podrazumijeva. Podrazumijevaju se HTML i CSS za frontend aplikacije. Od JS potreban je jedan fajl koji pokriva interakciju s korisnikom, tj reakcije na klik korisnika. Drugi JS fajl sluzi za pravila igre, tj da nisu sve tri tacke na istoj pravoj, da se trouglovi ne sijeku ni dodiruju, nemaju zajednicki vrh, da vrh ne lezi na stranici postojeceg.
Zavrsen fajl aplikacija.js.

22.12.2026.
Pocinjem rad na pravilaIgre.js gdje se radi provjera trouglova i odbijaju nedozovljene pozicije.

1. sve 3 tacke nisu na istoj pravoj - provjera jesu li kolone/redovi isti za sve tacke radi ali samo za horizontalne i vertikalne prave. Moze biti i preko y=kx+n pa porediti k ali moze dovesti do dijeljenja s nulom. Umjesto toga ide vektorski prozivod za vektore AB i AC gdje je tacka z=0, ako je on jednak 0 one su kolinearne. Tad se ne dozvoljava crtanje, ispisuje upozorenje i prazni lista tacaka.
2. pamcenje igraca i naizmjenicnost - stavljene dvije boje i varijabla za trenutnog igraca koje se izmjenjuju pri svakom crtanju. Dodana funkcija za provjeru da li se dodiruju stranice.
3. provjera da novi trougao ne dodiruje stare - funkcija koja pamti stranice, funkcija koja koristi vektorski proizvod da provjeri da li se stranice dodiruju, funkcija koja provjerava da li se toruglovi dodiruju i konacno funkcijakoja za za svaki novi trougao provjerava da li se dodiruje i sa jednim koji je vec na tabli
4. registrovanje kraja igre, kad nema vise dozvoljenih poteza
5. ispis pobjednika iz pravilaIgre, promjena boje tacaka u tamniju nijansu da se oznaci koje se ne mogu iskoristiti nakon svakog odabranog trokuta

zavrsena pravilaIgre, osnovni princip igre gotov

6. Pocinjem analizu za izvedbu slucajnog igraca sa seed. JS nema implementiran seed u Math.random, pa razmatram druge opcije. U obzir je dosla biblioteka seedrandom i razni algoritmi nadjeni na Stack Overflow i GitHubu, od kojih je prema procjeni Clauda, s mojom potvrdom odabran generator pseudo-nasumičnih brojeva splitmix32, koji je objavljen na GitHubu (korisnik bryc). Algoritam (64-bitni) napravili su Steele, Lea i Flood. Odabran je jer je kratak, seed je jedan broj i ne preskace vrijednosti.

23.12.2026.
Rad na slucajnom igracu. fajl slucajniIgrac gdje je unesen splitmix32 algoritam i funkcija postaviSeed da bi se partije mogle ponoviti (potrebno kasnije). Izdvojena provjera slobodnih tacaka iz postojiPotez u zasebnu funkciju jer je potrebna na dva mjesta. Napravljen izbor poteza gdje racunar bira tri slobodne tacke do 10000 puta. Ako mu to ne uspije, onda nađe sve dozvoljene poteze i probere jedan. U aplikacija.js dodana funkcija odigrajPotez u koju je ubacen dio iz Event Listenera platna, a tu se ona samo poziva da se ne ponavlja kod. 
Ubačen select element u index gdje korisnik bira da li igra protiv drugog korisnika ili kompjutera i polje za seed.
Dobijeno je to da se uz iste poteze sa stranice korisnika tj igrača 1 mogu dobiti isti potezi protiv kompjutera.
Rad na posebnim pločama, tj onoj koja traži izbacivanje tačaka po volji i igranje na takvoj ploči. Dodana funkcija jeIzbacena za provjeru tačaka, novi parametri u funkcijama za poteze (lista izbačenih tačaka, defaultno prazna pa se ništa ne mijenja za normalne ploče). U indexu dodano dugme Posebna ploča i event listener na njega pomoću kojeg se mogu početi uklanjati tačke. Provjera ploče je nova funkcija ispravnaTabla jer se koristi dvaput. Ako su dimenzije ploče iste, izbačene tačke ostaju i za novu partiju, a ako nisu, lista izbačenih se prazni.

24.12.2026.
Dodane varijable za boje ako se boje budu mijenjale na nivou igrice. Funkcija bojaIgraca koja vraća boju trenutnog igrača. Funkcija prikaziPoteze koja služi za vraćanje kroz rundu i pregled poteza. dugmad u index fajlu za pregled runde, tj prethodni i sljedeći potez. Event Listeneri za njih. Dodat i izbor za prvog igrača, da on ne mora biti čovjek. Funkcija za vrstu igrača na potezu i za potez računara.

25.12. Božić - pauza

26.12.2026.
Fajl za funkcije za AI igrača, ubačen u index, dodan minmax algoritam koji vraća najbolju vrijednost. Funkacija najboljiPotez koja vraća najbolji potez. Ubacivanje AI igrača u index i aplikacija fajlove. Dodano alfa i beta odsijecanje i ubrzan cijeli algoritam.

28.12.2026.
Dodatak funkcija za dodir dva trokuta, da se izračuna samo jednom i pamti, pa čita po potrebi. Zamjena maksimuma tačaka i poteza s varijablama da ih mogu mijenjati za provjeru koji je prikladan broj.

29.12.2026.
