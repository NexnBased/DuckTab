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

const PHASES = {
  night: {
    sky: "#0b1a3a",
    water: "#0a1a30",
    text: "#e8f0ff",
    muted: "#8ea8d8",
  },
  dawn: { sky: "#6b5a9a", water: "#3a3a6a", text: "#f0e8ff", muted: "#c0b0e8" },
  morning: {
    sky: "#7fc0e8",
    water: "#3a7fa8",
    text: "#123a4a",
    muted: "#2e5a6a",
  },
  afternoon: {
    sky: "#4fb3e8",
    water: "#2e6fa0",
    text: "#0f2a3a",
    muted: "#1e4a5a",
  },
  evening: {
    sky: "#e88a5a",
    water: "#8a4a3a",
    text: "#3a1a0a",
    muted: "#6a3a2a",
  },
  dusk: { sky: "#3a2a5a", water: "#1a1a3a", text: "#e8f0ff", muted: "#a8a0d0" },
};

function getPhase(hour) {
  if (hour >= 21 || hour < 5) return "night";
  if (hour >= 5 && hour < 7) return "dawn";
  if (hour >= 7 && hour < 12) return "morning";
  if (hour >= 12 && hour < 17) return "afternoon";
  if (hour >= 17 && hour < 19) return "evening";
  return "dusk";
}

function isSleeping(hour) {
  return hour >= 21 || hour < 6;
}

const dateEl = document.getElementById("date");
const timeEl = document.getElementById("time");
const sunEl = document.getElementById("sun");
const moonEl = document.getElementById("moon");
const duckWrapper = document.getElementById("duckWrapper");
const duckStatusEl = document.getElementById("duckStatus");

let currentPhase = null;
let currentSleeping = null;

function updateCelestial(hour) {
  if (sunEl) {
    const sunProgress = (hour - 6) / 12;
    if (sunProgress >= 0 && sunProgress <= 1) {
      sunEl.style.opacity = "1";
      sunEl.style.left = 5 + sunProgress * 90 + "%";
      sunEl.style.top = 88 - Math.sin(sunProgress * Math.PI) * 68 + "%";
    } else {
      sunEl.style.opacity = "0";
    }
  }

  if (moonEl) {
    const moonHour = (hour - 18 + 24) % 24;
    const moonProgress = moonHour / 12;
    if (moonProgress >= 0 && moonProgress <= 1) {
      moonEl.style.opacity = "1";
      moonEl.style.left = 5 + moonProgress * 90 + "%";
      moonEl.style.top = 88 - Math.sin(moonProgress * Math.PI) * 68 + "%";
    } else {
      moonEl.style.opacity = "0";
    }
  }
}

function updateDuckStatus(sleeping) {
  if (!duckStatusEl) return;
  duckStatusEl.textContent = sleeping
    ? "The duck is fast asleep."
    : "The duck is up and about.";
}

function Time() {
  const now = new Date();
  const hour = now.getHours() + now.getMinutes() / 60;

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

  const phase = getPhase(hour);
  if (phase !== currentPhase) {
    currentPhase = phase;
    const palette = PHASES[phase];
    document.documentElement.style.setProperty("--sky", palette.sky);
    document.documentElement.style.setProperty("--water", palette.water);
    document.documentElement.style.setProperty("--text", palette.text);
    document.documentElement.style.setProperty("--muted", palette.muted);
    document.body.classList.toggle("is-night", phase === "night");
  }

  updateCelestial(hour);

  const sleeping = isSleeping(hour);
  if (sleeping !== currentSleeping) {
    currentSleeping = sleeping;
    if (duckWrapper) {
      duckWrapper.classList.toggle("sleeping", sleeping);
    }
    updateDuckStatus(sleeping);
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
