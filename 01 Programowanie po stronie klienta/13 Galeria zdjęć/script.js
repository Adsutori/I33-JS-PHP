console.log("Skrypt zostal ladnie pieknie super podlaczony")


const danewtablicy = [
    ["tytuł 1 zdjecia", "opis zdjecia nr 1", "13.jpg"],
    ["tytuł 2 zdjecia", "opis zdjecia nr 2", "14.jpg"],
    ["tytuł 3 zdjecia", "opis zdjecia nr 3", "15.jpg"]

]

console.log(danewtablicy[2][2]);

let ktorezdjecie = 0;


function ustawzdjecie(nr) {
    console.log(`ustawiamy zdjecie nr ${nr}`)

    tytulzdjecia.textContent = danewtablicy[nr][0];
    duzezdjecie.src = (danewtablicy[nr][2]);
    duzezdjecie.alt = danewtablicy[nr][1];
    opiszdjecia.textContent = danewtablicy[nr][1];

    ktorezdjecie = nr;
}

function poprzedniezdjecie() {
    if (ktorezdjecie > 0)
        ustawzdjecie(ktorezdjecie - 1);
    else {
        ustawzdjecie(2);
    }
}

function nastepnezdjecie() {
    if (ktorezdjecie < 2) {
        ustawzdjecie(ktorezdjecie + 1);
    } else {
        ustawzdjecie(0);
    }
}