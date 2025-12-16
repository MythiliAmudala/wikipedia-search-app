let searchInputEl = document.getElementById("searchInput");
let searchResultsEl = document.getElementById("searchResults");
let spinnerEl = document.getElementById("spinner");

function createAndAppendSearchResult(result) {
    let { link, title, description } = result;

    let resultItemEl = document.createElement("div");
    resultItemEl.classList.add("result-item");

    let titleEl = document.createElement("a");
    titleEl.href = link;
    titleEl.target = "_blank";
    titleEl.textContent = title;
    titleEl.classList.add("result-title");

    let urlEl = document.createElement("a");
    urlEl.href = link;
    urlEl.target = "_blank";
    urlEl.textContent = link;
    urlEl.classList.add("result-url");

    let descriptionEl = document.createElement("p");
    descriptionEl.textContent = description;
    descriptionEl.classList.add("link-description");

    resultItemEl.appendChild(titleEl);
    resultItemEl.appendChild(document.createElement("br"));
    resultItemEl.appendChild(urlEl);
    resultItemEl.appendChild(descriptionEl);

    searchResultsEl.appendChild(resultItemEl);
}

function displayResults(results) {
    spinnerEl.classList.add("d-none");

    if (results.length === 0) {
        searchResultsEl.textContent = "No results found. Try a different keyword.";
        return;
    }

    for (let result of results) {
        createAndAppendSearchResult(result);
    }
}

function searchWikipedia(event) {
    if (event.key === "Enter") {
        let searchValue = searchInputEl.value.trim();
        if (searchValue === "") return;

        searchResultsEl.textContent = "";
        spinnerEl.classList.remove("d-none");

        fetch("https://apis.ccbp.in/wiki-search?search=" + searchValue)
            .then(response => response.json())
            .then(data => displayResults(data.search_results))
            .catch(() => {
                spinnerEl.classList.add("d-none");
                searchResultsEl.textContent = "Something went wrong. Please try again.";
            });
    }
}

searchInputEl.addEventListener("keydown", searchWikipedia);
