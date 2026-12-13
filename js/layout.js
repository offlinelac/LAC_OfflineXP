function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function createPageLink(page, root, currentPage, className = "menu-link") {
  const link = createElement("a", className);
  link.href = new URL(page.file, new URL(root, window.location.href)).href;
  link.dataset.pageLink = page.id;
  link.setAttribute("aria-current", page.id === currentPage ? "page" : "false");

  if (page.symbol) link.append(createElement("span", "menu-symbol", page.symbol));
  link.append(document.createTextNode(page.label));
  return link;
}

export function renderLayout(site, navigation, currentPage) {
  const root = document.body.dataset.root || "./";
  const header = document.querySelector("#site-header");
  const footer = document.querySelector("#site-footer");
  const taskbar = document.querySelector("#taskbar");

  const titleBar = createElement("div", "title-bar");
  const logo = createElement("img", "brand-icon");
  logo.src = new URL("Icon/icon.png", new URL(root, window.location.href)).href;
  logo.alt = "";
  titleBar.append(logo);

  const brand = createElement("div", "brand-copy");
  brand.append(createElement("h1", "", site.title));
  brand.append(createElement("p", "", site.tagline));
  titleBar.append(brand);

  const controls = createElement("div", "window-controls");
  controls.setAttribute("aria-hidden", "true");
  controls.append(createElement("span", "window-control", "_"));
  controls.append(createElement("span", "window-control", "□"));
  controls.append(createElement("span", "window-control close", "×"));
  titleBar.append(controls);
  header.append(titleBar);

  const nav = createElement("nav", "menu-bar");
  nav.setAttribute("aria-label", "Menu utama");
  navigation.forEach((page) => nav.append(createPageLink(page, root, currentPage)));
  header.append(nav);

  const footerContent = createElement("div", "site-footer");
  const copyright = createElement(
    "span",
    "",
    `© 2026 ${site.owner}. Windows XP adalah merek dagang Microsoft; situs ini tidak berafiliasi.`
  );
  const footerLinks = createElement("nav", "footer-links");
  footerLinks.setAttribute("aria-label", "Informasi situs");
  ["about", "policy"].forEach((pageId) => {
    const page = navigation.find((item) => item.id === pageId);
    if (page) footerLinks.append(createPageLink(page, root, currentPage, ""));
  });
  footerContent.append(copyright, footerLinks);
  footer.append(footerContent);

  const startMenu = createElement("div", "start-menu");
  startMenu.id = "start-menu";
  startMenu.hidden = true;
  startMenu.append(createElement("div", "start-menu-heading", site.title));
  const startList = createElement("nav", "start-menu-list");
  startList.setAttribute("aria-label", "Menu Start");
  navigation.forEach((page) => startList.append(createPageLink(page, root, currentPage, "")));
  startMenu.append(startList);

  const startButton = createElement("button", "start-button");
  startButton.type = "button";
  startButton.setAttribute("aria-expanded", "false");
  startButton.setAttribute("aria-controls", "start-menu");
  startButton.append(createElement("span", "start-orb", "XP"));
  startButton.append(document.createTextNode("Start"));

  const clock = createElement("time", "taskbar-clock");
  clock.id = "taskbar-clock";
  taskbar.className = "taskbar";
  taskbar.append(startMenu, startButton, clock);

  document.title = `${navigation.find((page) => page.id === currentPage)?.label || site.title} - ${site.title}`;
}
