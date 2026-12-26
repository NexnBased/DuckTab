const SEARCH_ENGINES = {
  google: {
    name: "Google",
    url: "https://google.com",
    icon: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Google_Favicon_2025.svg/250px-Google_Favicon_2025.svg.png",
  },
  duckduckgo: {
    name: "DuckDuckGo",
    url: "https://duckduckgo.com",
    icon: "https://thumb.wikimedia.org/wikipedia/en/thumb/9/90/The_DuckDuckGo_Duck.png/1280px-The_DuckDuckGo_Duck.png",
  },
  bing: {
    name: "Bing",
    url: "https://bing.com",
    icon: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Bing_Logo.svg/960px-Bing_Logo.svg.png",
  },
};

const selectEngine = document.getElementById("selectEngine");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const engineIcon = document.getElementById("engineIcon");

function applyEngine(engineKey) {
  activeEngine = SEARCH_ENGINES[engineKey] || SEARCH_ENGINES.google;
  engineIcon.src = activeEngine.icon;
  engineIcon.alt = `${activeEngine.name} icon`;
}

const savedEngineKey = localStorage.getItem("searchEngine") || "google";
let activeEngine;
selectEngine.value = savedEngineKey;
applyEngine(savedEngineKey);

selectEngine.addEventListener("change", (event) => {
  const selectedKey = event.target.value;
  localStorage.setItem("searchEngine", selectedKey);
  applyEngine(selectedKey);
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = searchInput.value.trim();
  if (query) {
    window.location.href = activeEngine.url + encodeURIComponent(query);
  }
});
