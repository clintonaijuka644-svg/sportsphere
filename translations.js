
(function () {
  const translations = {
    "Home": "Nyumbani",
    "Sports": "Michezo",
    "Football": "Mpira wa Miguu",
    "Basketball": "Mpira wa Kikapu",
    "Tennis": "Tenisi",
    "News": "Habari",
    "Fixtures": "Ratiba",
    "Profile": "Wasifu",
    "My Profile": "Wasifu Wangu",
    "Settings": "Mipangilio",
    "Account": "Akaunti",
    "Account information": "Taarifa za akaunti",
    "Notifications": "Arifa",
    "Notification preferences": "Mipangilio ya arifa",
    "Privacy": "Faragha",
    "Privacy preferences": "Mipangilio ya faragha",
    "Language": "Lugha",
    "Appearance": "Muonekano",
    "Dark": "Giza",
    "Light": "Mwanga",
    "Security": "Usalama",
    "Account security": "Usalama wa akaunti",
    "Log Out": "Toka",
    "Save Changes": "Hifadhi Mabadiliko",
    "Save Profile": "Hifadhi Wasifu",
    "Points History": "Historia ya Pointi",
    "Name": "Jina",
    "Full Name": "Jina Kamili",
    "Email": "Barua Pepe",
    "Email Address": "Anwani ya Barua Pepe",
    "Username": "Jina la Mtumiaji",
    "Country": "Nchi",
    "Uganda": "Uganda",
    "Favourite Teams": "Timu Unazozipenda",
    "My Sports": "Michezo Yangu",
    "Back to Home": "Rudi Nyumbani",
    "← Back": "← Rudi",
    "← Settings": "← Mipangilio",
    "SPORTSPHERE HIGHLIGHTS": "VIVUTIO VYA SPORTSPHERE",
    "● FEATURED": "● MAALUM",
    "Experience the world of sports": "Furahia ulimwengu wa michezo",
    "Discover competitions, teams and sporting stories.": "Gundua mashindano, timu na habari za michezo.",
    "Explore sports": "Gundua michezo",
    "Premier League": "Ligi Kuu",
    "Serie A": "Serie A",
    "La Liga": "La Liga",
    "Bundesliga": "Bundesliga",
    "AFCON": "AFCON",
    "Champions League": "Ligi ya Mabingwa",
    "Featured Matches": "Mechi Maalum",
    "View all →": "Tazama Zote →",
    "Explore →": "Gundua →",
    "Football Central": "Kituo cha Mpira wa Miguu",
    "Fixtures, results, teams and league information.": "Ratiba, matokeo, timu na taarifa za ligi.",
    "Basketball Central": "Kituo cha Mpira wa Kikapu",
    "Explore basketball competitions and updates.": "Gundua mashindano na taarifa za mpira wa kikapu.",
    "Tennis Central": "Kituo cha Tenisi",
    "Discover tournaments and player information.": "Gundua mashindano na taarifa za wachezaji.",
    "Upcoming Fixtures": "Ratiba Zijazo",
    "Match schedules will appear here.": "Ratiba za mechi zitaonekana hapa.",
    "Latest Sports News": "Habari za Hivi Karibuni za Michezo",
    "Sports stories and updates will appear here.": "Habari na taarifa za michezo zitaonekana hapa.",
    "Your world of sports.": "Ulimwengu wako wa michezo.",
    "Independent sports information platform.": "Jukwaa huru la taarifa za michezo.",
    "Allow others to view your profile": "Ruhusu wengine kuona wasifu wako",
    "Show when you are active": "Onyesha unapokuwa mtandaoni",
    "Personalized Content": "Maudhui Yanayokufaa",
    "Use preferences to customize content": "Tumia mapendeleo kubinafsisha maudhui",
    "Enter full name": "Ingiza jina kamili",
    "Enter email address": "Ingiza anwani ya barua pepe",
    "Enter username": "Ingiza jina la mtumiaji",
    "Enter country": "Ingiza nchi",
    "Your name": "Jina lako",
    "Email address": "Anwani ya barua pepe"
  };

  function readSavedLanguage() {
    try {
      const value = localStorage.getItem("sportsphereLanguage");
      if (value) return value;
    } catch (error) {}

    const match = document.cookie.match(
      /(?:^|;\s*)sportsphereLanguage=([^;]+)/
    );

    return match ? match[1] : "en";
  }

  function saveLanguage(language) {
    try {
      localStorage.setItem("sportsphereLanguage", language);
    } catch (error) {}

    document.cookie =
      "sportsphereLanguage=" + language +
      ";path=/;max-age=31536000;SameSite=Lax";
  }

  function translatePage(language) {
    const swahili = language === "sw";

    document.documentElement.lang = swahili ? "sw" : "en";

    function translateTextNodes(root) {
      const walker = document.createTreeWalker(
        root,
        NodeFilter.SHOW_TEXT
      );

      let node;

      while ((node = walker.nextNode())) {
        if (!node.parentElement) continue;

        if (
          ["SCRIPT", "STYLE", "TEXTAREA", "CODE"].includes(
            node.parentElement.tagName
          )
        ) continue;

        const original = node.nodeValue;
        const trimmed = original.trim();

        if (!trimmed) continue;

        if (!node.dataset) continue;

        if (!node._sportsphereOriginal) {
          node._sportsphereOriginal = trimmed;
        }

        const english = node._sportsphereOriginal;

        const translated = swahili
          ? (translations[english] || english)
          : english;

        if (translated !== trimmed) {
          node.nodeValue = original.replace(trimmed, translated);
        }
      }
    }

    translateTextNodes(document.body);

    document.querySelectorAll(
      "input[placeholder], textarea[placeholder]"
    ).forEach(element => {
      if (!element.dataset.englishPlaceholder) {
        element.dataset.englishPlaceholder =
          element.placeholder;
      }

      element.placeholder = swahili
        ? (translations[element.dataset.englishPlaceholder] ||
           element.dataset.englishPlaceholder)
        : element.dataset.englishPlaceholder;
    });

    document.querySelectorAll("option").forEach(element => {
      if (!element.dataset.englishText) {
        element.dataset.englishText = element.textContent;
      }

      const english = element.dataset.englishText;

      element.textContent = swahili
        ? (translations[english] || english)
        : english;
    });

    document.querySelectorAll("[aria-label]").forEach(element => {
      if (!element.dataset.englishAria) {
        element.dataset.englishAria = element.getAttribute("aria-label");
      }

      const english = element.dataset.englishAria;

      element.setAttribute(
        "aria-label",
        swahili ? (translations[english] || english) : english
      );
    });
  }

  function initialize() {
    const language = readSavedLanguage();
    translatePage(language);

    const selector = document.getElementById("languageSelect");

    if (selector) {
      selector.value = language;

      selector.addEventListener("change", function () {
        saveLanguage(this.value);
        translatePage(this.value);
      });
    }

    // Translate content added later, including generated match cards.
    const observer = new MutationObserver(function (mutations) {
      mutations.forEach(function (mutation) {
        mutation.addedNodes.forEach(function (node) {
          if (node.nodeType === Node.ELEMENT_NODE) {
            translatePage(readSavedLanguage());
          }
        });
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }
})();
