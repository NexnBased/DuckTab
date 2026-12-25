const usernameInput = document.getElementById("username");
const usernameDisplay = document.getElementById("usernameDisplay");
const greetingElement = document.getElementById("greeting");

function updateUsernameDisplay(name) {
  const trimmedName = name.trim();
  if (!trimmedName) {
    usernameDisplay.textContent = "";
    return;
  }

  const formattedName =
    trimmedName.charAt(0).toUpperCase() + trimmedName.slice(1).toLowerCase();
  usernameDisplay.textContent = `, ${formattedName}`;
}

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

function Greeting() {
  const hour = new Date().getHours();
  let greeting = "";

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
