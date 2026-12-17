
const WINT_LAT = 47.4988;
const WINT_LON = 8.7237;

const LAT = 47.3769;
const LON = 8.5417;

let map;


// Buttons
$(document).ready(function () {

    $("#cat-button").click(function () {
        loadCat();
    });

    $("#bitcoin-button").click(function () {
        loadBitcoin();
    });

    $("#weather-button").click(function () {
        loadWeather();
    });

    $("#charging-button").click(function () {
        loadChargingStations();
    });

    $("#map-button").click(function () {
        loadMap();
    });

});


// A: Katzenbild
function loadCat() {

    const url =
        "https://api.thecatapi.com/v1/images/search";

    $.getJSON(url, function (data) {

        const imageUrl = data[0].url;

        $("#cat-result").html(`
            <img src="${imageUrl}" class="img-fluid">
        `);

    });

}


// B: Bitcoin
function loadBitcoin() {

    const url =
        "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd,chf";

    $.getJSON(url, function (data) {

        const usd = data.bitcoin.usd;
        const chf = data.bitcoin.chf;

        $("#bitcoin-result").html(`
            USD: $ ${usd}<br>
            CHF: ${chf}
        `);

    });

}


// C: Wetter
function loadWeather() {

    const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&forecast_days=1&timezone=Europe/Zurich`;

    $.getJSON(url, function (data) {

        const maxTemp =
            data.daily.temperature_2m_max[0];

        const minTemp =
            data.daily.temperature_2m_min[0];

        const rain =
            data.daily.precipitation_sum[0];

        $("#weather-result").html(`
            Ort: Zürich, CH<br>
            Tmax: ${maxTemp} °C<br>
            Tmin: ${minTemp} °C<br>
            Niederschlag: ${rain} mm
        `);

    });

}


// D: Strom-Tankstellen
function loadChargingStations() {

    const url =
        "https://data.geo.admin.ch/ch.bfe.ladestellen-elektromobilitaet/data/ch.bfe.ladestellen-elektromobilitaet.json";

    $("#charging-result").text("Ladestationen werden geladen...");

    $.getJSON(url)

        .done(function (data) {

            console.log("API funktioniert!");
            console.log(data);

            $("#charging-result").text(
                "Daten erfolgreich geladen!"
            );

        })

        .fail(function (xhr, status, error) {

            console.log("Fehler:", status, error);

            $("#charging-result").text(
                "Fehler beim Laden der Ladestationen."
            );

        });

}


// Entfernung berechnen
function getDistance(lat1, lon1, lat2, lon2) {

    const R = 6371;

    const dLat =
        (lat2 - lat1) * Math.PI / 180;

    const dLon =
        (lon2 - lon1) * Math.PI / 180;

    const a =
        Math.sin(dLat / 2) *
        Math.sin(dLat / 2) +

        Math.cos(lat1 * Math.PI / 180) *
        Math.cos(lat2 * Math.PI / 180) *

        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    const c =
        2 * Math.atan2(
            Math.sqrt(a),
            Math.sqrt(1 - a)
        );

    return R * c;
}


// E: Karte
function loadMap() {

    if (map) {
        map.remove();
    }

    // Karte erstellen und auf Zürich zentrieren
    map = L.map("map").setView(
        [LAT, LON],
        13
    );

    // Schweizer Karte von geo.admin.ch laden
    L.tileLayer(
        "https://wmts.geo.admin.ch/1.0.0/ch.swisstopo.pixelkarte-farbe/default/current/3857/{z}/{x}/{y}.jpeg",
        {
            attribution: "&copy; swisstopo",
            maxZoom: 18
        }
    ).addTo(map);

    // Marker für Zürich
    L.marker([LAT, LON])
        .addTo(map)
        .bindPopup("Zürich")
        .openPopup();

}

// Lieblingstier laden
function load_lieblings_Tier() {

    const url = "https://www.bing.com/images/search?q=quokka";

    window.open(url, "_blank");

}

// Button mit Funktion verbinden
$(document).ready(function () {

    $("#tier-button").click(function () {

        load_lieblings_Tier();

    });

});

// Formular absenden
function sende_Formular() { 
    const url = "https://webhook.site/3c46d699-4470-457b-adb8-57978ee5d011";
    window.open(url, "blank");
}

// Button Fomular mit Funktion verbinden
$(document).ready(function () {

    $("#absendenButton").click(function () {

        sende_Formular();

    });

});
