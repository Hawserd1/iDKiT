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

  for (const cell of document.querySelectorAll(".field-cell")) {
    cell.hidden = !cell.querySelector("li:not([hidden]) .topic-link");
  }

  if (searchEmpty) searchEmpty.hidden = visibleCount > 0;
  if (searchStatus) {
    searchStatus.textContent = query
      ? `${visibleCount} ${visibleCount === 1 ? "topic" : "topics"} found`
      : "";
  }
}

topicSearch?.addEventListener("input", filterTopics);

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
const contactForm = document.querySelector(".contact-form");

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const submitBtn = contactForm.querySelector("button[type='submit']");
  const nameInput = contactForm.querySelector("#name");
  const senderName = nameInput?.value.trim() || "there";

  if (submitBtn) {
    const originalText = submitBtn.textContent;
    submitBtn.textContent = `Thanks, ${senderName}! Message received.`;
    submitBtn.disabled = true;

    setTimeout(() => {
      contactForm.reset();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 3500);
  }
});

console.log(
  "%c HI THERE! %c Thanks for inspecting the code. Built from scratch with semantic HTML, CSS, and vanilla JS.",
);