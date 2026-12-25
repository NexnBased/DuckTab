const button = document.getElementById("settings-trigger");
const modal = document.querySelector("footer > section.settings");

button.addEventListener("click", (e) => {
  e.stopPropagation();
  modal.classList.add("open");
});

document.addEventListener("click", (e) => {
  if (modal.classList.contains("open") && !modal.contains(e.target)) {
    modal.classList.remove("open");
  }
});
