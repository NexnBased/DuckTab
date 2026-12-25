const SEARCH_ENGINES = {
  google: {
    name: "google",
    url: "https://www.google.com/search?q=",
  },
  duckduckgo: {
    name: "duckduckgo",
    url: "https://duckduckgo.com/?q=",
  },
  bing: {
    name: "bing",
    url: "https://bing.com/search?q=",
  },
};

const activeEngine = SEARCH_ENGINES.google;
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = searchInput.value.trim();
  if (query) {
    window.location.href = activeEngine.url + encodeURIComponent(query);
  }
});
