const daneWTablicy = [
    ['tytul 1 zdjecia', 'opis 1 zdjecia', '13.jpg'],
    ['tytul 2 zdjecia', 'opis 2 zdjecia', '14.jpg'],
    ['tytul 3 zdjecia', 'opis 3 zdjecia', '15.jpg'],
]

let aktualneZdjecie = 0;

function ustawzdjecie(numer) {
    tytulzdjecia.textContent = daneWTablicy[numer][0];
    duzezdjecie.src = daneWTablicy[numer][2];
    opiszdjecia.textContent = daneWTablicy[numer][1];

    aktualneZdjecie = numer;
}

function poprzedniezdjecie() {
    if (aktualneZdjecie !== 0) {
        aktualneZdjecie--;
        ustawzdjecie(aktualneZdjecie);
    } else {
        aktualneZdjecie = 2;
        ustawzdjecie(aktualneZdjecie);
    }
}

function nastepnezdjecie() {
    if (aktualneZdjecie !== 2) {
        aktualneZdjecie++;
        ustawzdjecie(aktualneZdjecie);
    } else {
        aktualneZdjecie = 0;
        ustawzdjecie(aktualneZdjecie);
    }
}