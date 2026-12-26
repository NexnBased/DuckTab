function reset() {
  localStorage.removeItem("username");
  localStorage.removeItem("searchEngine");
  window.location.reload();
}

const SEARCH_ENGINES = {
  google: {
    name: "Google",
    url: "https://www.google.com/search?q=",
    icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Google_Favicon_2025.svg/250px-Google_Favicon_2025.svg.png",
  },
  duckduckgo: {
    name: "DuckDuckGo",
    url: "https://duckduckgo.com/?q=",
    icon: "https://upload.wikimedia.org/wikipedia/en/thumb/9/90/The_DuckDuckGo_Duck.png/1280px-The_DuckDuckGo_Duck.png",
  },
  bing: {
    name: "Bing",
    url: "https://www.bing.com/search?q=",
    icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Bing_Logo.svg/960px-Bing_Logo.svg.png",
  },
};

const DEFAULT_ENGINE = "google";
const selectEngine = document.getElementById("selectEngine");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const engineIcon = document.getElementById("engineIcon");

let activeEngine = SEARCH_ENGINES[DEFAULT_ENGINE];
function applyEngine(engineKey) {
  const key = SEARCH_ENGINES[engineKey] ? engineKey : DEFAULT_ENGINE;
  activeEngine = SEARCH_ENGINES[key];
  if (engineIcon) {
    engineIcon.src = activeEngine.icon;
    engineIcon.alt = `${activeEngine.name} icon`;
  }
  if (selectEngine) {
    selectEngine.value = key;
  }
  return key;
}

if (selectEngine) {
  const savedEngineKey = localStorage.getItem("searchEngine");
  const validKey = SEARCH_ENGINES[savedEngineKey]
    ? savedEngineKey
    : DEFAULT_ENGINE;
  selectEngine.value = validKey;
  applyEngine(validKey);

  selectEngine.addEventListener("change", (event) => {
    const selectedKey = applyEngine(event.target.value);
    localStorage.setItem("searchEngine", selectedKey);
  });
}

if (searchForm && searchInput) {
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = searchInput.value.trim();
    if (query) {
      window.location.href = activeEngine.url + encodeURIComponent(query);
    }
  });
}

const dateEl = document.getElementById("date");
const timeEl = document.getElementById("time");
function Time() {
  const now = new Date();

  if (timeEl) {
    timeEl.textContent = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  }

  if (dateEl) {
    dateEl.textContent = now.toLocaleDateString([], {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }
}

Time();
setInterval(Time, 1000);

const button = document.getElementById("settings-trigger");
const modal = document.querySelector("footer > section.settings");
if (button && modal) {
  button.addEventListener("click", (e) => {
    e.stopPropagation();
    modal.classList.toggle("open");
  });

  document.addEventListener("click", (e) => {
    if (modal.classList.contains("open") && !modal.contains(e.target)) {
      modal.classList.remove("open");
    }
  });
}

const usernameInput = document.getElementById("username");
const usernameDisplay = document.getElementById("usernameDisplay");
const greetingElement = document.getElementById("greeting");

function updateUsernameDisplay(name) {
  if (!usernameDisplay) return;

  const trimmedName = name.trim();
  if (!trimmedName) {
    usernameDisplay.textContent = "";
    return;
  }

  const formattedName =
    trimmedName.charAt(0).toUpperCase() + trimmedName.slice(1).toLowerCase();
  usernameDisplay.textContent = `, ${formattedName}`;
}

if (usernameInput) {
  const savedName = localStorage.getItem("username");
  if (savedName) {
    usernameInput.value = savedName;
    updateUsernameDisplay(savedName);
  }

  usernameInput.addEventListener("input", (event) => {
    const currentValue = event.target.value;
    localStorage.setItem("username", currentValue);
    updateUsernameDisplay(currentValue);
  });
}

function Greeting() {
  if (!greetingElement) return;
  const hour = new Date().getHours();
  let greeting;

  if (hour >= 5 && hour < 12) {
    greeting = "Good Morning";
  } else if (hour >= 12 && hour < 17) {
    greeting = "Good Afternoon";
  } else if (hour >= 17 && hour < 21) {
    greeting = "Good Evening";
  } else {
    greeting = "Good Night";
  }

  greetingElement.textContent = greeting;
}

Greeting();
setInterval(Greeting, 60000);
