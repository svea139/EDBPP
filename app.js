const NEWS_API =
    "https://freenewsapi.ai/v1/search?host=www.20min.ch&lang=de&sort=date&size=30";

const newsContainer = document.getElementById("news-container");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("error");
const refreshButton = document.getElementById("refreshNews");
const topicFilter = document.getElementById("topicFilter");

let loadedArticles = [];


/* -----------------------------
   NEWS LADEN
----------------------------- */

async function loadNews() {

    loading.classList.remove("d-none");
    errorMessage.classList.add("d-none");

    newsContainer.innerHTML = "";

    try {

        const response = await fetch(NEWS_API);

        if (!response.ok) {
            throw new Error("News konnten nicht geladen werden.");
        }

        const data = await response.json();

        loadedArticles = data.results || [];

        loading.classList.add("d-none");

        applyFilter();

    } catch (error) {

        console.error("Fehler beim Laden der News:", error);

        loading.classList.add("d-none");
        errorMessage.classList.remove("d-none");

    }
}


/* -----------------------------
   NEWS ANZEIGEN
----------------------------- */

function renderNews(articles) {

    newsContainer.innerHTML = "";

    if (articles.length === 0) {

        const messageColumn = document.createElement("div");
        messageColumn.className = "col-12";

        const alert = document.createElement("div");
        alert.className = "alert alert-warning";
        alert.textContent =
            "Für dieses Thema wurden momentan keine Artikel gefunden.";

        messageColumn.appendChild(alert);
        newsContainer.appendChild(messageColumn);

        return;
    }


    articles.forEach(article => {

        const column = document.createElement("div");

        column.className =
            "col-12 col-md-6 col-lg-4";


        const card = document.createElement("div");

        card.className =
            "card h-100 shadow-sm news-card";


        const cardBody = document.createElement("div");

        cardBody.className =
            "card-body d-flex flex-column";


        /* Quelle */

        const badge = document.createElement("span");

        badge.className =
            "badge text-bg-danger mb-3 align-self-start";

        badge.textContent = "20 Minuten";


        /* Titel */

        const title = document.createElement("h3");

        title.className = "h5";

        title.textContent =
            article.title || "Kein Titel vorhanden";


        /* Datum */

        const dateText = document.createElement("p");

        dateText.className =
            "small text-secondary mt-2";


        if (article.published_at) {

            const date =
                new Date(article.published_at);

            dateText.textContent =
                date.toLocaleString(
                    "de-CH",
                    {
                        dateStyle: "medium",
                        timeStyle: "short"
                    }
                );

        } else {

            dateText.textContent =
                "Datum nicht verfügbar";

        }


        /* Beschreibung */

        if (article.description) {

            const description =
                document.createElement("p");

            description.className =
                "text-secondary";

            description.textContent =
                article.description;

            cardBody.appendChild(badge);
            cardBody.appendChild(title);
            cardBody.appendChild(dateText);
            cardBody.appendChild(description);

        } else {

            cardBody.appendChild(badge);
            cardBody.appendChild(title);
            cardBody.appendChild(dateText);

        }


        /* Artikel-Link */

        const buttonContainer =
            document.createElement("div");

        buttonContainer.className =
            "mt-auto";


        const link =
            document.createElement("a");

        link.className =
            "btn btn-outline-primary";

        link.textContent =
            "Artikel lesen";

        link.href =
            article.url;

        link.target =
            "_blank";

        link.rel =
            "noopener noreferrer";


        buttonContainer.appendChild(link);

        cardBody.appendChild(buttonContainer);

        card.appendChild(cardBody);

        column.appendChild(card);

        newsContainer.appendChild(column);

    });

}


/* -----------------------------
   THEMEN FILTER
----------------------------- */

function applyFilter() {

    const selectedTopic =
        topicFilter.value;


    if (selectedTopic === "all") {

        renderNews(loadedArticles);

        return;

    }


    const filteredArticles =
        loadedArticles.filter(article => {

            const searchText =
                (
                    (article.title || "") +
                    " " +
                    (article.description || "")
                ).toLowerCase();


            /* Schweiz */

            if (selectedTopic === "schweiz") {

                return (
                    searchText.includes("schweiz") ||
                    searchText.includes("zürich") ||
                    searchText.includes("bern") ||
                    searchText.includes("basel") ||
                    searchText.includes("luzern") ||
                    searchText.includes("winterthur") ||
                    searchText.includes("st. gallen") ||
                    searchText.includes("genf") ||
                    searchText.includes("lausanne") ||
                    searchText.includes("bundesrat")
                );

            }


            /* Welt */

            if (selectedTopic === "welt") {

                return (
                    searchText.includes("usa") ||
                    searchText.includes("europa") ||
                    searchText.includes("china") ||
                    searchText.includes("russland") ||
                    searchText.includes("ukraine") ||
                    searchText.includes("israel") ||
                    searchText.includes("frankreich") ||
                    searchText.includes("deutschland") ||
                    searchText.includes("italien") ||
                    searchText.includes("grossbritannien")
                );

            }


            /* Sport */

            if (selectedTopic === "sport") {

                return (
                    searchText.includes("sport") ||
                    searchText.includes("fussball") ||
                    searchText.includes("fußball") ||
                    searchText.includes("hockey") ||
                    searchText.includes("tennis") ||
                    searchText.includes("ski") ||
                    searchText.includes("formel 1") ||
                    searchText.includes("champions league") ||
                    searchText.includes("super league") ||
                    searchText.includes("nati")
                );

            }


            /* Wirtschaft */

            if (selectedTopic === "wirtschaft") {

                return (
                    searchText.includes("wirtschaft") ||
                    searchText.includes("börse") ||
                    searchText.includes("aktie") ||
                    searchText.includes("bitcoin") ||
                    searchText.includes("krypto") ||
                    searchText.includes("unternehmen") ||
                    searchText.includes("firma") ||
                    searchText.includes("bank") ||
                    searchText.includes("franken") ||
                    searchText.includes("preis")
                );

            }


            /* Politik */

            if (selectedTopic === "politik") {

                return (
                    searchText.includes("politik") ||
                    searchText.includes("bundesrat") ||
                    searchText.includes("parlament") ||
                    searchText.includes("regierung") ||
                    searchText.includes("wahl") ||
                    searchText.includes("abstimmung") ||
                    searchText.includes("präsident") ||
                    searchText.includes("minister")
                );

            }


            /* Technik */

            if (selectedTopic === "technik") {

                return (
                    searchText.includes("technik") ||
                    searchText.includes("technologie") ||
                    searchText.includes("ki") ||
                    searchText.includes("künstliche intelligenz") ||
                    searchText.includes("apple") ||
                    searchText.includes("google") ||
                    searchText.includes("microsoft") ||
                    searchText.includes("chatgpt") ||
                    searchText.includes("iphone") ||
                    searchText.includes("software")
                );

            }


            /* Unterhaltung */

            if (selectedTopic === "unterhaltung") {

                return (
                    searchText.includes("film") ||
                    searchText.includes("musik") ||
                    searchText.includes("star") ||
                    searchText.includes("promi") ||
                    searchText.includes("sänger") ||
                    searchText.includes("schauspiel") ||
                    searchText.includes("serie") ||
                    searchText.includes("netflix") ||
                    searchText.includes("kino") ||
                    searchText.includes("show")
                );

            }


            return true;

        });


    renderNews(filteredArticles);

}


/* -----------------------------
   EVENTS
----------------------------- */


/* News aktualisieren */

refreshButton.addEventListener(
    "click",
    loadNews
);


/* Themenfilter ändern */

topicFilter.addEventListener(
    "change",
    applyFilter
);


/* -----------------------------
   START
----------------------------- */


/* News direkt beim Öffnen laden */

loadNews();


/* Alle 5 Minuten aktualisieren */

setInterval(
    loadNews,
    5 * 60 * 1000
);