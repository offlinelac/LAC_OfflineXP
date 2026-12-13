export function initializeInteractions() {
  const startButton = document.querySelector(".start-button");
  const startMenu = document.querySelector("#start-menu");
  const clock = document.querySelector("#taskbar-clock");

  const updateClock = () => {
    const now = new Date();
    clock.dateTime = now.toISOString();
    clock.textContent = new Intl.DateTimeFormat("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(now);
  };

  const closeMenu = () => {
    startMenu.hidden = true;
    startButton.setAttribute("aria-expanded", "false");
  };

  startButton.addEventListener("click", () => {
    const isOpen = startButton.getAttribute("aria-expanded") === "true";
    startButton.setAttribute("aria-expanded", String(!isOpen));
    startMenu.hidden = isOpen;
  });

  document.addEventListener("click", (event) => {
    if (!startMenu.contains(event.target) && !startButton.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  startMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  updateClock();
  window.setInterval(updateClock, 30_000);
}
