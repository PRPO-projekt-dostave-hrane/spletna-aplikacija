# Dostava hrane - spletna aplikacija

Frontend za sistem dostave hrane, napisan v Angularju. Podpira [uporabniške zgodbe](https://github.com/PRPO-projekt-dostave-hrane/dokumentacija/blob/main/docs/uporabniske-zgodbe.md) za dve vlogi:

- **stranka**: pregled restavracij in menijev, košarica in oddaja naročila, plačilo, preklic, sledenje statusu in ocena;
- **restavracija**: sprejem in zavrnitev naročil, prevzem in dostava (dostavljalec je del restavracije), urejanje menija.

Prijave ni: na začetni strani izbereš vlogo. Naročila, ki jih oddaš kot stranka, si aplikacija zapomni v brskalniku.

## Zahteve

- Node.js 24
- Angular CLI (`npm install -g @angular/cli`)
- tekoče storitve katalog (port 8081) in naročila (port 8080), npr. z `docker compose up -d` v repozitoriju [namestitev](https://github.com/PRPO-projekt-dostave-hrane/namestitev)

## Razvoj

```shell
npm ci
ng serve
```

Aplikacija teče na `http://localhost:4200`. Razvojni strežnik zahteve na `/v1/restavracije` pošilja katalogu, na `/v1/narocila` pa naročilom ([proxy.conf.json](proxy.conf.json)), zato brskalnik vidi en izvor in CORS ni potreben.

## Gradnja in testi

```shell
ng build
ng test --watch=false
```

## Vsebnik

Slika se zgradi z večstopenjskim `Dockerfile`: prva stopnja zgradi aplikacijo z Node.js, druga jo streže z nginx. [nginx.conf](nginx.conf) pošilja `/v1/restavracije` storitvi `katalog`, `/v1/narocila` pa storitvi `narocila`, zato slika teče skupaj z njima, npr. v repozitoriju [namestitev](https://github.com/PRPO-projekt-dostave-hrane/namestitev).

```shell
docker build -t matick1/spletna-aplikacija:1.0.0 .
```
