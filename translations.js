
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
    "Notifications": "Arifa",
    "Privacy": "Faragha",
    "Language": "Lugha",
    "Appearance": "Muonekano",
    "Dark": "Giza",
    "Light": "Mwanga",
    "Security": "Usalama",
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
    "Favourite Teams": "Timu Unazozipenda",
    "My Sports": "Michezo Yangu",
    "Back to Home": "Rudi Nyumbani",
    "SPORTSPHERE HIGHLIGHTS": "VIVUTIO VYA SPORTSPHERE",
    "Experience the world of sports": "Furahia ulimwengu wa michezo",
    "Explore sports": "Gundua michezo",
    "Featured Matches": "Mechi Maalum",
    "Football Central": "Kituo cha Mpira wa Miguu",
    "Basketball Central": "Kituo cha Mpira wa Kikapu",
    "Tennis Central": "Kituo cha Tenisi",
    "Upcoming Fixtures": "Ratiba Zijazo",
    "Latest Sports News": "Habari za Hivi Karibuni za Michezo",
    "Your world of sports.": "Ulimwengu wako wa michezo.",
    "Independent sports information platform.": "Jukwaa huru la taarifa za michezo.",
    "Premier League": "Ligi Kuu",
    "La Liga": "La Liga",
    "Bundesliga": "Bundesliga",
    "Champions League": "Ligi ya Mabingwa",
    "AFCON": "AFCON",
    "Serie A": "Serie A",
    "View all →": "Tazama Zote →",
    "Explore →": "Gundua →",
    "Back": "Rudi",
    "Profile Visibility": "Mwonekano wa Wasifu",
    "Activity Status": "Hali ya Shughuli",
    "Personalized Content": "Maudhui Yanayokufaa",
    "Allow others to view your profile": "Ruhusu wengine kuona wasifu wako",
    "Show when you are active": "Onyesha unapokuwa mtandaoni",
    "Use preferences to customize content": "Tumia mapendeleo kubinafsisha maudhui"
  };

  const originalTexts = new WeakMap();

  function getLanguage() {
    try {
      return localStorage.getItem("sportsphereLanguage") || "en";
    } catch (e) {
      return "en";
    }
  }

  function translate(root) {
    const swahili = getLanguage() === "sw";

    document.documentElement.lang = swahili ? "sw" : "en";

    const walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_TEXT
    );

    let node;

    while ((node = walker.nextNode())) {
      const parent = node.parentElement;

      if (!parent || ["SCRIPT", "STYLE", "TEXTAREA", "CODE"].includes(parent.tagName)) {
        continue;
      }

      if (!originalTexts.has(node)) {
        originalTexts.set(node, node.nodeValue);
      }

      const original = originalTexts.get(node);
      const trimmed = original.trim();

      if (!trimmed) continue;

      const translated = swahili
        ? translations[trimmed] || trimmed
        : trimmed;

      if (node.nodeValue !== original.replace(trimmed, translated)) {
        node.nodeValue = original.replace(trimmed, translated);
      }
    }

    document.querySelectorAll(
      "input[placeholder], textarea[placeholder]"
    ).forEach(el => {
      if (!el.dataset.originalPlaceholder) {
        el.dataset.originalPlaceholder = el.placeholder;
      }

      const original = el.dataset.originalPlaceholder;

      el.placeholder = swahili
        ? translations[original] || original
        : original;
    });
  }

  function setLanguage(language) {
    try {
      localStorage.setItem("sportsphereLanguage", language);
    } catch (e) {}

    document.cookie =
      "sportsphereLanguage=" + language +
      ";path=/;max-age=31536000;SameSite=Lax";

    translate(document.body);
  }

  function start() {
    const selector = document.getElementById("languageSelect");

    if (selector) {
      selector.value = getLanguage();

      selector.addEventListener("change", function () {
        setLanguage(this.value);
      });
    }

    translate(document.body);

    const observer = new MutationObserver(function (mutations) {
      mutations.forEach(mutation => {
        mutation.addedNodes.forEach(node => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            translate(node);
          } else if (node.nodeType === Node.TEXT_NODE) {
            translate(node.parentElement || document.body);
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
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }

  window.setSportsphereLanguage = setLanguage;
})();
