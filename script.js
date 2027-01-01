const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

menuToggle?.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  primaryNav?.classList.toggle("is-open", !isExpanded);
});

primaryNav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement && menuToggle) {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  }
});

// Extension pages: each cell's <h3> becomes a button that collapses/expands the cell's topics
for (const cell of document.querySelectorAll(".ext-cell")) {
  const heading = cell.querySelector("h3");
  const groups = Array.from(cell.querySelectorAll(".nav-group"));
  if (!heading || groups.length === 0) continue;

  const body = document.createElement("div");
  body.className = "ext-body";
  body.id = `${cell.id || "ext"}-body`;
  groups[0].before(body);
  body.append(...groups);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "ext-toggle";
  button.setAttribute("aria-expanded", "false");
  cell.classList.add("is-collapsed"); // closed by default
  button.setAttribute("aria-controls", body.id);
  button.append(heading.textContent.trim());
  const chevron = document.createElement("span");
  chevron.className = "ext-chevron";
  chevron.setAttribute("aria-hidden", "true");
  button.append(chevron);
  heading.replaceChildren(button);

  button.addEventListener("click", () => {
    const collapsed = cell.classList.toggle("is-collapsed");
    button.setAttribute("aria-expanded", String(!collapsed));
  });
}

const topicSearch = document.querySelector("#topic-search");
const topicLinks = Array.from(document.querySelectorAll(".topic-link"));
const searchEmpty = document.querySelector("#search-empty");
const searchStatus = document.querySelector("#search-status");

document.querySelector(".header-search")?.addEventListener("click", () => topicSearch?.focus());

function filterTopics() {
  const query = topicSearch?.value.trim().toLocaleLowerCase() ?? "";
  let visibleCount = 0;

  for (const link of topicLinks) {
    const listItem = link.closest("li");
    const searchableText = `${listItem?.textContent ?? link.textContent} ${link.dataset.search ?? ""}`.toLocaleLowerCase();
    const isMatch = searchableText.includes(query);
    if (listItem) listItem.hidden = !isMatch;
    if (isMatch) visibleCount++;
  }

  for (const group of document.querySelectorAll(".topic-group")) {
    group.hidden = !group.querySelector("li:not([hidden]) .topic-link");
  }

  // Extension pages: each .nav-group (a titled block of centered links) is searched as a whole
  for (const group of document.querySelectorAll(".nav-group")) {
    const groupText = `${group.textContent} ${group.dataset.search ?? ""}`.toLocaleLowerCase();
    const isMatch = groupText.includes(query);
    group.hidden = !isMatch;
    if (isMatch) visibleCount++;
  }

  for (const cell of document.querySelectorAll(".field-cell")) {
    cell.hidden = !cell.querySelector("li:not([hidden]) .topic-link, .nav-group:not([hidden])");
    // while searching, collapsed extension cells open so their matches are visible
    cell.classList.toggle("search-open", query !== "");
  }

  if (searchEmpty) searchEmpty.hidden = visibleCount > 0;
  if (searchStatus) {
    searchStatus.textContent = query
      ? `${visibleCount} ${visibleCount === 1 ? "topic" : "topics"} found`
      : "";
  }
}

topicSearch?.addEventListener("input", () => {
  filterTopics();
  // Filtering shortens the page, which can leave the search box scrolled under the sticky header.
  // Keep it just below the header while the person types.
  const box = document.querySelector(".hero-search");
  const header = document.querySelector(".site-header");
  if (!box || !header) return;
  const limit = header.getBoundingClientRect().bottom + 12;
  const top = box.getBoundingClientRect().top;
  if (top < limit) window.scrollBy({ top: top - limit, behavior: "instant" });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !(event.target instanceof HTMLInputElement) && !(event.target instanceof HTMLTextAreaElement)) {
    event.preventDefault();
    topicSearch?.focus();
  }
  if (event.key === "Escape" && document.activeElement === topicSearch) {
    topicSearch.value = "";
    filterTopics();
    topicSearch.blur();
  }
});
