# JC360 Website

Multi-page marketing site for JC360 / JobCTRL.

## Fájlok

```
index.html              ← Főoldal (interaktív scroll → "choose your industry")
financial-services.html ← Financial Services & Banking (interaktív dashboard)
it-services.html        ← IT Services & Back Office (interaktív dashboard)
healthcare.html         ← Healthcare landing page
insurance.html          ← Insurance landing page
support.js              ← Runtime az interaktív dashboardokhoz — NE TÖRÖLD!
```

## FONTOS: support.js

A Financial és IT oldal interaktív dashboardja egy `support.js` nevű
futtatókörnyezetre épül. Ha ez a fájl hiányzik vagy üres, a dashboard
nem töltődik be (üres táblázat, üres grafikon). Mindig tartsd a többi
fájl mellett, ugyanabban a mappában.

## Helyi megtekintés (NEM duplakattintással!)

A böngésző biztonsági okból blokkolja a helyi fájlok közti navigációt,
ezért egy egyszerű webszerver kell:

**Python (Mac/Linux, általában van):**
```bash
cd jc360-site
python3 -m http.server 8000
```
Majd: http://localhost:8000

**Node.js:**
```bash
npx serve .
```

## GitHub Pages (ingyenes publikus URL, domain nélkül)

1. Töltsd fel az összes fájlt egy **public** GitHub repóba.
2. Repo → Settings → Pages → Branch: `main`, mappa: `/ (root)` → Save.
3. Pár perc múlva kapsz egy URL-t: `https://FELHASZNALONEV.github.io/REPO-NEV/`

## Szerkesztés

Minden oldal egyetlen `.html` fájl, bármilyen kódszerkesztővel (pl. VS Code)
szerkeszthető. A fájlneveket NE változtasd meg, mert a navigáció a nevekre épül.

## Hiányzó industry oldalak

A főoldalon 6 industry-kártya van, de még csak 4 landing page készült el:
- **Telecommunications** — még nincs oldal
- **Shared Services / GBS / GCC** — még nincs oldal

Ezek linkjei jelenleg a főoldalra mutatnak vissza. Ha elkészülnek az
oldalak, csak tedd be őket a mappába, és állítsd át a főoldalon a megfelelő
kártya `href`-jét az új fájlnévre.
