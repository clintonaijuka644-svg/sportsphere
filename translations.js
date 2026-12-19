
const translations = {
  en: {
    "Home": "Home",
    "Sports": "Sports",
    "Football": "Football",
    "Basketball": "Basketball",
    "Tennis": "Tennis",
    "News": "News",
    "Fixtures": "Fixtures",
    "Results": "Results",
    "Standings": "Standings",
    "Explore": "Explore",
    "Profile": "Profile",
    "Settings": "Settings",
    "Account Settings": "Account Settings",
    "Privacy Settings": "Privacy Settings",
    "Notifications": "Notifications",
    "Language": "Language",
    "Save Changes": "Save Changes",
    "Edit Profile": "Edit Profile",
    "Log Out": "Log Out",
    "Search": "Search",
    "Search sports...": "Search sports...",
    "Today": "Today",
    "Yesterday": "Yesterday",
    "Tomorrow": "Tomorrow",
    "Live": "Live",
    "Upcoming": "Upcoming",
    "Completed": "Completed",
    "Loading...": "Loading...",
    "No results found": "No results found",
    "English": "English",
    "Swahili": "Swahili"
  },

  sw: {
    "Home": "Nyumbani",
    "Sports": "Michezo",
    "Football": "Mpira wa Miguu",
    "Basketball": "Mpira wa Kikapu",
    "Tennis": "Tenisi",
    "News": "Habari",
    "Fixtures": "Ratiba",
    "Results": "Matokeo",
    "Standings": "Msimamo",
    "Explore": "Gundua",
    "Profile": "Wasifu",
    "Settings": "Mipangilio",
    "Account Settings": "Mipangilio ya Akaunti",
    "Privacy Settings": "Mipangilio ya Faragha",
    "Notifications": "Arifa",
    "Language": "Lugha",
    "Save Changes": "Hifadhi Mabadiliko",
    "Edit Profile": "Hariri Wasifu",
    "Log Out": "Ondoka",
    "Search": "Tafuta",
    "Search sports...": "Tafuta michezo...",
    "Today": "Leo",
    "Yesterday": "Jana",
    "Tomorrow": "Kesho",
    "Live": "Moja kwa Moja",
    "Upcoming": "Inayofuata",
    "Completed": "Imekamilika",
    "Loading...": "Inapakia...",
    "No results found": "Hakuna matokeo yaliyopatikana",
    "English": "Kiingereza",
    "Swahili": "Kiswahili"
  }
};

(function () {
  const STORAGE_KEY = "sportsphereLanguage";

  function getLanguage() {
    return localStorage.getItem(STORAGE_KEY) || "en";
  }

  function translateText(text, language) {
    const cleanText = text.trim();
    return translations[language]?.[cleanText] || text;
  }

  function translatePage() {
    const language = getLanguage();

    document.documentElement.lang = language;

    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT
    );

    const textNodes = [];

    while (walker.nextNode()) {
      textNodes.push(walker.currentNode);
    }

    textNodes.forEach(node => {
      if (!node.parentElement) return;

      if (
        ["SCRIPT", "STYLE", "NOSCRIPT"].includes(
          node.parentElement.tagName
        )
      ) return;

      const original = node.textContent.trim();
      if (!original) return;

      if (!node.dataset) return;

      if (!node.__sportsphereOriginal) {
        node.__sportsphereOriginal = node.textContent;
      }

      const originalText = node.__sportsphereOriginal;
      node.textContent = translateText(originalText, language);
    });

    document.querySelectorAll(
      "input[placeholder], textarea[placeholder], button[title]"
    ).forEach(element => {
      const attribute = element.hasAttribute("placeholder")
        ? "placeholder"
        : "title";

      const original = element.dataset.translationOriginal ||
        element.getAttribute(attribute);

      element.dataset.translationOriginal = original;

      element.setAttribute(
        attribute,
        translateText(original, language)
      );
    });

    document.querySelectorAll("select option").forEach(option => {
      const original = option.dataset.translationOriginal ||
        option.textContent.trim();

      option.dataset.translationOriginal = original;
      option.textContent = translateText(original, language);
    });
  }

  window.setSportsphereLanguage = function (language) {
    if (!translations[language]) return;

    localStorage.setItem(STORAGE_KEY, language);
    translatePage();
  };

  document.addEventListener("DOMContentLoaded", () => {
    translatePage();

    const selector = document.querySelector(
      "#languageSelect, #language, [name='language']"
    );

    if (selector) {
      selector.value = getLanguage();

      selector.addEventListener("change", event => {
        window.setSportsphereLanguage(event.target.value);
      });
    }

  let translationTimer;

const observer = new MutationObserver(() => {
  clearTimeout(translationTimer);
  translationTimer = setTimeout(translatePage, 150);
});

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  });
})();
