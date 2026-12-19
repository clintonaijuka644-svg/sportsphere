
const SPORTS_TRANSLATIONS = {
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
  "My Profile": "Wasifu Wangu",
  "Settings": "Mipangilio",
  "Account": "Akaunti",
  "Account Settings": "Mipangilio ya Akaunti",
  "Privacy": "Faragha",
  "Privacy Settings": "Mipangilio ya Faragha",
  "Notifications": "Arifa",
  "Language": "Lugha",
  "Appearance": "Muonekano",
  "Security": "Usalama",
  "Log Out": "Ondoka",
  "Save Changes": "Hifadhi Mabadiliko",
  "Save Profile": "Hifadhi Wasifu",
  "Edit Profile": "Hariri Wasifu",
  "Points History": "Historia ya Pointi",
  "Favourite Teams": "Timu Ninazopenda",
  "My Sports": "Michezo Yangu",
  "Back to Home": "Rudi Nyumbani",
  "Full Name": "Jina Kamili",
  "Email Address": "Anwani ya Barua Pepe",
  "Username": "Jina la Mtumiaji",
  "Country": "Nchi",
  "Name": "Jina",
  "Email": "Barua Pepe",
  "Uganda": "Uganda",
  "Today": "Leo",
  "Yesterday": "Jana",
  "Tomorrow": "Kesho",
  "Live": "Moja kwa Moja",
  "Upcoming": "Inayofuata",
  "Completed": "Imekamilika",
  "Featured Matches": "Mechi Maarufu",
  "Upcoming Fixtures": "Ratiba Zijazo",
  "Latest Sports News": "Habari za Hivi Karibuni za Michezo",
  "Experience the world of sports": "Furahia ulimwengu wa michezo",
  "Discover competitions, teams and sporting stories.": "Gundua mashindano, timu na habari za michezo.",
  "Football Central": "Kituo cha Mpira wa Miguu",
  "Basketball Central": "Kituo cha Mpira wa Kikapu",
  "Tennis Central": "Kituo cha Tenisi",
  "Search": "Tafuta",
  "Search sports...": "Tafuta michezo...",
  "Loading...": "Inapakia...",
  "No results found": "Hakuna matokeo yaliyopatikana",
  "English": "Kiingereza",
  "Swahili": "Kiswahili",
  "Dark": "Giza",
  "Light": "Mwanga",
  "← Back": "← Rudi",
  "← Settings": "← Mipangilio",
  "Account information": "Taarifa za akaunti",
  "Notification preferences": "Mipangilio ya arifa",
  "Privacy preferences": "Mipangilio ya faragha",
  "Account security": "Usalama wa akaunti",
  "Profile Visibility": "Mwonekano wa Wasifu",
  "Allow others to view your profile": "Ruhusu wengine kuona wasifu wako",
  "Activity Status": "Hali ya Shughuli",
  "Show when you are active": "Onyesha unapokuwa mtandaoni",
  "Personalized Content": "Maudhui Yanayokufaa",
  "Use preferences to customize content": "Tumia mapendeleo kubinafsisha maudhui",
  "Enter full name": "Weka jina kamili",
  "Enter email address": "Weka anwani ya barua pepe",
  "Enter username": "Weka jina la mtumiaji",
  "Enter country": "Weka nchi",
  "Your name": "Jina lako",
  "Email address": "Anwani ya barua pepe",
  "Points": "Pointi",
  "Your world of sports.": "Ulimwengu wako wa michezo.",
  "Independent sports information platform.": "Jukwaa huru la taarifa za michezo."
};

(function () {
  const KEY = "sportsphereLanguage";
  const originals = new WeakMap();
  let timer = null;

  function language() {
    return localStorage.getItem(KEY) || "en";
  }

  function translate(value) {
    if (language() !== "sw") return value;

    const trimmed = value.trim();
    const translated = SPORTS_TRANSLATIONS[trimmed];

    if (!translated) return value;

    return value.replace(trimmed, translated);
  }

  function remember(node, value) {
    if (!originals.has(node)) originals.set(node, value);
    return originals.get(node);
  }

  function applyTranslations() {
    if (!document.body) return;

    document.documentElement.lang = language();

    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT
    );

    let node;

    while ((node = walker.nextNode())) {
      const parent = node.parentElement;

      if (!parent) continue;

      if (
        ["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName) ||
        parent.isContentEditable
      ) continue;

      const original = remember(node, node.textContent);

      if (original.trim()) {
        node.textContent = translate(original);
      }
    }

    document.querySelectorAll(
      "input[placeholder], textarea[placeholder], input[aria-label], button[aria-label], [title]"
    ).forEach(element => {
      ["placeholder", "aria-label", "title"].forEach(attribute => {
        if (!element.hasAttribute(attribute)) return;

        const original = element.dataset["original" + attribute] ||
          element.getAttribute(attribute);

        element.dataset["original" + attribute] = original;
        element.setAttribute(attribute, translate(original));
      });
    });

    document.querySelectorAll("select option").forEach(option => {
      const original = option.dataset.originalText ||
        option.textContent;

      option.dataset.originalText = original;
      option.textContent = translate(original);
    });
  }

  window.setSportsphereLanguage = function (lang) {
    if (!["en", "sw"].includes(lang)) return;

    localStorage.setItem(KEY, lang);
    applyTranslations();
  };

  document.addEventListener("DOMContentLoaded", function () {
    const selector = document.querySelector("#languageSelect");

    if (selector) {
      selector.value = language();

      selector.addEventListener("change", function () {
        window.setSportsphereLanguage(this.value);
      });
    }

    applyTranslations();

    const observer = new MutationObserver(function () {
      clearTimeout(timer);
      timer = setTimeout(applyTranslations, 150);
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  });
})();
