function appendText(parent, tag, text, className = "") {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = text;
  parent.append(element);
}

function renderAction(section, action) {
  const button = document.createElement("a");
  button.className = "card-action";
  button.textContent = action.label;

  if (action.url) {
    const url = new URL(action.url);
    if (url.protocol !== "https:") {
      throw new Error(`Tautan eksternal harus memakai HTTPS: ${action.label}`);
    }
    button.href = url.href;
    button.target = "_blank";
    button.rel = "noopener noreferrer";
  }

  section.append(button);
}

export function renderPage(page) {
  const main = document.querySelector("#page-content");
  main.replaceChildren();

  const hero = document.createElement("section");
  hero.className = "hero";
  hero.setAttribute("aria-labelledby", "page-title");
  appendText(hero, "p", page.eyebrow, "eyebrow");
  appendText(hero, "h2", page.title);
  hero.lastElementChild.id = "page-title";
  appendText(hero, "p", page.lead, "lead");
  main.append(hero);

  const grid = document.createElement("div");
  grid.className = "content-grid";
  page.sections.forEach((item) => {
    const card = document.createElement("section");
    card.className = "content-card";
    appendText(card, "h3", item.heading);

    (item.paragraphs || []).forEach((paragraph) => appendText(card, "p", paragraph));

    if (item.bullets?.length) {
      const list = document.createElement("ul");
      item.bullets.forEach((bullet) => appendText(list, "li", bullet));
      card.append(list);
    }

    if (item.action) renderAction(card, item.action);
    grid.append(card);
  });
  main.append(grid);

  if (page.notice) appendText(main, "aside", page.notice, "callout");
}

export function renderError(message) {
  const main = document.querySelector("#page-content");
  const error = document.createElement("p");
  error.className = "error-message";
  error.setAttribute("role", "alert");
  error.textContent = message;
  main.replaceChildren(error);
}
