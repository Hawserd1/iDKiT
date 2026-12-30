
/* =========================================
   NAVIGATION
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

menuToggle?.addEventListener("click", () => {
  const isExpanded =
    menuToggle.getAttribute("aria-expanded") === "true";

  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  primaryNav?.classList.toggle("is-open", !isExpanded);
});

primaryNav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement && menuToggle) {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  }
});


/* =========================================
   TOPIC SEARCH
========================================= */

const topicSearch = document.querySelector("#topic-search");
const topicLinks = Array.from(
  document.querySelectorAll(".topic-link")
);

const searchEmpty = document.querySelector("#search-empty");
const searchStatus = document.querySelector("#search-status");

document.querySelector(".header-search")?.addEventListener(
  "click",
  () => topicSearch?.focus()
);

function filterTopics() {
  const query =
    topicSearch?.value.trim().toLocaleLowerCase() ?? "";

  let visibleCount = 0;

  for (const link of topicLinks) {
    const listItem = link.closest("li");

    const searchableText =
      `${listItem?.textContent ?? link.textContent} ${
        link.dataset.search ?? ""
      }`.toLocaleLowerCase();

    const isMatch = searchableText.includes(query);

    if (listItem) listItem.hidden = !isMatch;
    if (isMatch) visibleCount++;
  }

  for (const group of document.querySelectorAll(".topic-group")) {
    group.hidden = !group.querySelector(
      "li:not([hidden]) .topic-link"
    );
  }

  for (const group of document.querySelectorAll(".nav-group")) {
    const groupText =
      `${group.textContent} ${group.dataset.search ?? ""}`
        .toLocaleLowerCase();

    const isMatch = groupText.includes(query);

    group.hidden = !isMatch;
    if (isMatch) visibleCount++;
  }

  for (const cell of document.querySelectorAll(".field-cell")) {
    cell.hidden = !cell.querySelector(
      "li:not([hidden]) .topic-link, .nav-group:not([hidden])"
    );
  }

  if (searchEmpty) {
    searchEmpty.hidden = visibleCount > 0;
  }

  if (searchStatus) {
    searchStatus.textContent = query
      ? `${visibleCount} ${
          visibleCount === 1 ? "topic" : "topics"
        } found`
      : "";
  }
}

topicSearch?.addEventListener("input", filterTopics);

document.addEventListener("keydown", (event) => {
  if (
    event.key === "/" &&
    !(event.target instanceof HTMLInputElement) &&
    !(event.target instanceof HTMLTextAreaElement)
  ) {
    event.preventDefault();
    topicSearch?.focus();
  }

  if (
    event.key === "Escape" &&
    document.activeElement === topicSearch
  ) {
    topicSearch.value = "";
    filterTopics();
    topicSearch.blur();
  }
});


/* =========================================
   iDKiT LANGUAGE SETTINGS
   Shared language preference across pages
========================================= */

const LANGUAGE_STORAGE_KEY = "idkit-language";
const ORIGINAL_PAGE_KEY = "idkit-original-page";

const availableLanguages = {
  "Afrikaans": "af",
  "Albanian": "sq",
  "Amharic": "am",
  "Arabic": "ar",
  "Armenian": "hy",
  "Assamese": "as",
  "Aymara": "ay",
  "Azerbaijani": "az",
  "Bambara": "bm",
  "Basque": "eu",
  "Belarusian": "be",
  "Bengali": "bn",
  "Bhojpuri": "bho",
  "Bosnian": "bs",
  "Bulgarian": "bg",
  "Catalan": "ca",
  "Cebuano": "ceb",
  "Chichewa": "ny",
  "Chinese (Simplified)": "zh-CN",
  "Chinese (Traditional)": "zh-TW",
  "Corsican": "co",
  "Croatian": "hr",
  "Czech": "cs",
  "Danish": "da",
  "Dhivehi": "dv",
  "Dogri": "doi",
  "Dutch": "nl",
  "English": "en",
  "Esperanto": "eo",
  "Estonian": "et",
  "Ewe": "ee",
  "Filipino": "tl",
  "Finnish": "fi",
  "French": "fr",
  "Frisian": "fy",
  "Galician": "gl",
  "Georgian": "ka",
  "German": "de",
  "Greek": "el",
  "Guarani": "gn",
  "Gujarati": "gu",
  "Haitian Creole": "ht",
  "Hausa": "ha",
  "Hawaiian": "haw",
  "Hebrew": "iw",
  "Hindi": "hi",
  "Hmong": "hmn",
  "Hungarian": "hu",
  "Icelandic": "is",
  "Igbo": "ig",
  "Ilocano": "ilo",
  "Indonesian": "id",
  "Irish": "ga",
  "Italian": "it",
  "Japanese": "ja",
  "Javanese": "jw",
  "Kannada": "kn",
  "Kazakh": "kk",
  "Khmer": "km",
  "Kinyarwanda": "rw",
  "Konkani": "gom",
  "Korean": "ko",
  "Krio": "kri",
  "Kurdish (Kurmanji)": "ku",
  "Kurdish (Sorani)": "ckb",
  "Kyrgyz": "ky",
  "Lao": "lo",
  "Latin": "la",
  "Latvian": "lv",
  "Lingala": "ln",
  "Lithuanian": "lt",
  "Luganda": "lg",
  "Luxembourgish": "lb",
  "Macedonian": "mk",
  "Maithili": "mai",
  "Malagasy": "mg",
  "Malay": "ms",
  "Malayalam": "ml",
  "Maltese": "mt",
  "Maori": "mi",
  "Marathi": "mr",
  "Meiteilon (Manipuri)": "mni-Mtei",
  "Mizo": "lus",
  "Mongolian": "mn",
  "Myanmar (Burmese)": "my",
  "Nepali": "ne",
  "Norwegian": "no",
  "Odia (Oriya)": "or",
  "Oromo": "om",
  "Pashto": "ps",
  "Persian": "fa",
  "Polish": "pl",
  "Portuguese": "pt",
  "Punjabi": "pa",
  "Quechua": "qu",
  "Romanian": "ro",
  "Russian": "ru",
  "Samoan": "sm",
  "Sanskrit": "sa",
  "Scots Gaelic": "gd",
  "Sepedi": "nso",
  "Serbian": "sr",
  "Sesotho": "st",
  "Shona": "sn",
  "Sindhi": "sd",
  "Sinhala": "si",
  "Slovak": "sk",
  "Slovenian": "sl",
  "Somali": "so",
  "Spanish": "es",
  "Sundanese": "su",
  "Swahili": "sw",
  "Swedish": "sv",
  "Tajik": "tg",
  "Tamil": "ta",
  "Tatar": "tt",
  "Telugu": "te",
  "Thai": "th",
  "Tigrinya": "ti",
  "Tsonga": "ts",
  "Turkish": "tr",
  "Turkmen": "tk",
  "Twi": "ak",
  "Ukrainian": "uk",
  "Urdu": "ur",
  "Uyghur": "ug",
  "Uzbek": "uz",
  "Vietnamese": "vi",
  "Welsh": "cy",
  "Xhosa": "xh",
  "Yiddish": "yi",
  "Yoruba": "yo",
  "Zulu": "zu"
};

const languageInput = document.querySelector("#site-language");

const languageCodeToName = Object.fromEntries(
  Object.entries(availableLanguages).map(
    ([name, code]) => [code, name]
  )
);

function isGoogleTranslateHost() {
  return (
    location.hostname === "translate.google.com" ||
    location.hostname.endsWith(".translate.goog")
  );
}

function makeTranslationUrl(targetLanguage, originalUrl) {
  const translateUrl = new URL(
    "https://translate.google.com/translate"
  );

  translateUrl.searchParams.set("sl", "auto");
  translateUrl.searchParams.set("tl", targetLanguage);
  translateUrl.searchParams.set("u", originalUrl);

  return translateUrl.toString();
}

function restoreLanguagePreference() {
  let savedCode = "en";

  try {
    savedCode =
      localStorage.getItem(LANGUAGE_STORAGE_KEY) || "en";
  } catch (error) {}

  if (languageInput) {
    languageInput.value =
      languageCodeToName[savedCode] || "English";
  }

  if (savedCode !== "en" && !isGoogleTranslateHost()) {
    const currentUrl = location.href;

    try {
      localStorage.setItem(ORIGINAL_PAGE_KEY, currentUrl);
    } catch (error) {}

    location.replace(
      makeTranslationUrl(savedCode, currentUrl)
    );
  }
}

restoreLanguagePreference();

languageInput?.addEventListener("change", () => {
  const selectedName = languageInput.value.trim();
  const selectedCode = availableLanguages[selectedName];

  if (!selectedCode) {
    languageInput.setCustomValidity(
      "Please choose a language from the suggestions."
    );

    languageInput.reportValidity();
    languageInput.setCustomValidity("");
    return;
  }

  try {
    localStorage.setItem(
      LANGUAGE_STORAGE_KEY,
      selectedCode
    );
  } catch (error) {}

  if (selectedCode === "en") {
    let originalUrl = location.href;

    try {
      originalUrl =
        localStorage.getItem(ORIGINAL_PAGE_KEY) ||
        originalUrl;

      localStorage.removeItem(LANGUAGE_STORAGE_KEY);
      localStorage.removeItem(ORIGINAL_PAGE_KEY);
    } catch (error) {}

    if (isGoogleTranslateHost()) {
      location.assign(originalUrl);
    } else {
      location.reload();
    }

    return;
  }

  let originalUrl = location.href;

  try {
    originalUrl =
      localStorage.getItem(ORIGINAL_PAGE_KEY) ||
      originalUrl;

    if (!isGoogleTranslateHost()) {
      localStorage.setItem(
        ORIGINAL_PAGE_KEY,
        location.href
      );
    }
  } catch (error) {}

  location.assign(
    makeTranslationUrl(selectedCode, originalUrl)
  );
});
