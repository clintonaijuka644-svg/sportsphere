
/* ==========================================
   SPORTSPHERE — GLOBAL TRANSLATION SYSTEM
   English 🇬🇧 | Kiswahili 🇰🇪
========================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "sportsphereLanguage";

  const translations = {
    en: {},
    sw: {
      "Home": "Nyumbani",
      "Explore": "Gundua",
      "Sports": "Michezo",
      "Football": "Mpira wa miguu",
      "Basketball": "Mpira wa kikapu",
      "Tennis": "Tenisi",
      "Volleyball": "Mpira wa wavu",
      "News": "Habari",
      "Latest News": "Habari za hivi karibuni",
      "Sports News": "Habari za michezo",
      "Fixtures": "Ratiba ya mechi",
      "Results": "Matokeo",
      "Standings": "Msimamo",
      "Teams": "Timu",
      "Players": "Wachezaji",
      "Leagues": "Ligi",
      "Competitions": "Mashindano",
      "Matches": "Mechi",
      "Live": "Moja kwa moja",
      "Upcoming": "Zinazokuja",
      "Completed": "Zilizokamilika",
      "Search": "Tafuta",
      "Search sports": "Tafuta michezo",
      "Search here": "Tafuta hapa",
      "Profile": "Wasifu",
      "My Profile": "Wasifu wangu",
      "Edit Profile": "Hariri wasifu",
      "Settings": "Mipangilio",
      "Account Settings": "Mipangilio ya akaunti",
      "Privacy Settings": "Mipangilio ya faragha",
      "Language": "Lugha",
      "Select Language": "Chagua lugha",
      "English": "Kiingereza",
      "Swahili": "Kiswahili",
      "Notifications": "Arifa",
      "Messages": "Ujumbe",
      "Connections": "Miunganisho",
      "Friends": "Marafiki",
      "Following": "Unafuata",
      "Followers": "Wafuasi",
      "Saved": "Zilizohifadhiwa",
      "Favorites": "Vipendwa",
      "About": "Kuhusu",
      "Help": "Msaada",
      "Contact Us": "Wasiliana nasi",
      "Log In": "Ingia",
      "Login": "Ingia",
      "Sign In": "Ingia",
      "Sign Up": "Jisajili",
      "Register": "Jisajili",
      "Log Out": "Toka",
      "Logout": "Toka",
      "Password": "Nenosiri",
      "Email": "Barua pepe",
      "Username": "Jina la mtumiaji",
      "Name": "Jina",
      "Full Name": "Jina kamili",
      "Save": "Hifadhi",
      "Save Changes": "Hifadhi mabadiliko",
      "Cancel": "Ghairi",
      "Delete": "Futa",
      "Edit": "Hariri",
      "Update": "Sasisha",
      "Submit": "Wasilisha",
      "Send": "Tuma",
      "Share": "Shiriki",
      "Upload": "Pakia",
      "Loading...": "Inapakia...",
      "Loading": "Inapakia",
      "No results found": "Hakuna matokeo yaliyopatikana",
      "View All": "Tazama yote",
      "See More": "Tazama zaidi",
      "Read More": "Soma zaidi",
      "Back": "Rudi",
      "Next": "Endelea",
      "Previous": "Iliyotangulia",
      "Today": "Leo",
      "Yesterday": "Jana",
      "Tomorrow": "Kesho",
      "Time": "Muda",
      "Date": "Tarehe",
      "Status": "Hali",
      "Description": "Maelezo",
      "Category": "Kategoria",
      "General": "Jumla",
      "Other": "Nyingine",
      "Welcome": "Karibu",
      "Welcome Back": "Karibu tena",
      "Get Started": "Anza",
      "Discover sports": "Gundua michezo",
      "Stay updated": "Endelea kupata taarifa",
      "Your account": "Akaunti yako",
      "Account": "Akaunti",
      "Security": "Usalama",
      "Change Password": "Badilisha nenosiri",
      "Confirm Password": "Thibitisha nenosiri",
      "Current Password": "Nenosiri la sasa",
      "New Password": "Nenosiri jipya",
      "Enable Notifications": "Washa arifa",
      "Disable Notifications": "Zima arifa",
      "Privacy": "Faragha",
      "Public": "Wazi kwa wote",
      "Private": "Faragha",
      "Dark Mode": "Hali ya giza",
      "Light Mode": "Hali ya mwanga",
      "No data available": "Hakuna data inayopatikana",
      "Try Again": "Jaribu tena",
      "Something went wrong": "Hitilafu imetokea",
      "Success": "Imefanikiwa",
      "Failed": "Imeshindikana",
      "Close": "Funga",
      "Open": "Fungua",
      "Menu": "Menyu",
      "Dashboard": "Dashibodi",
      "Home Page": "Ukurasa wa nyumbani",
      "Sportsphere": "SPORTSPHERE"
    }
  };

  const originalTexts = new WeakMap();
  const translatedTexts = new WeakMap();
  const originalAttributes = new WeakMap();

  let currentLanguage = "en";
  let observer = null;
  let applying = false;

  function getLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === "sw" ? "sw" : "en";
    } catch {
      return "en";
    }
  }

  function translateText(text) {
    const clean = text.trim();

    if (!clean) return text;

    const dictionary = translations[currentLanguage];
    const translated = dictionary[clean];

    if (!translated) return text;

    const start = text.indexOf(clean);
    return text.slice(0, start) +
      translated +
      text.slice(start + clean.length);
  }

  function translateTextNode(node) {
    if (!node || node.nodeType !== Node.TEXT_NODE) return;

    const parent = node.parentElement;

    if (!parent) return;

    if (
      parent.closest(
        "script, style, noscript, textarea, code, pre, [data-no-translate]"
      )
    ) return;

    let original = originalTexts.get(node);

    if (original === undefined) {
      original = node.textContent;
      originalTexts.set(node, original);
    }

    const lastTranslated = translatedTexts.get(node);

    if (lastTranslated !== undefined &&
        node.textContent !== lastTranslated) {
      original = node.textContent;
      originalTexts.set(node, original);
    }

    if (currentLanguage === "en") {
      node.textContent = original;
      translatedTexts.set(node, original);
      return;
    }

    const result = translateText(original);

    node.textContent = result;
    translatedTexts.set(node, result);
  }

  function translateAttributes(element) {
    const attributes = [
      "placeholder",
      "title",
      "aria-label",
      "alt"
    ];

    let saved = originalAttributes.get(element);

    if (!saved) {
      saved = {};
      originalAttributes.set(element, saved);
    }

    attributes.forEach(attribute => {
      if (!element.hasAttribute(attribute)) return;

      if (saved[attribute] === undefined) {
        saved[attribute] = element.getAttribute(attribute);
      }

      const original = saved[attribute];

      if (currentLanguage === "en") {
        element.setAttribute(attribute, original);
      } else {
        element.setAttribute(
          attribute,
          translateText(original)
        );
      }
    });
  }

  function translateElement(element) {
    if (!element || element.nodeType !== Node.ELEMENT_NODE) return;

    translateAttributes(element);

    const walker = document.createTreeWalker(
      element,
      NodeFilter.SHOW_TEXT
    );

    let node;

    while ((node = walker.nextNode())) {
      translateTextNode(node);
    }
  }

  function applyLanguage(language) {
    currentLanguage = language === "sw" ? "sw" : "en";

    applying = true;

    document.documentElement.lang = currentLanguage;

    translateElement(document.body);

    document.querySelectorAll(
      "#languageSelect, [data-language-selector]"
    ).forEach(select => {
      select.value = currentLanguage;
    });

    applying = false;

    try {
      localStorage.setItem(STORAGE_KEY, currentLanguage);
    } catch (error) {
      console.warn("Could not save language preference.", error);
    }

    document.dispatchEvent(
      new CustomEvent("sportsphere:languageChanged", {
        detail: { language: currentLanguage }
      })
    );
  }

  function watchPageChanges() {
    if (observer) observer.disconnect();

    observer = new MutationObserver(mutations => {
      if (applying) return;

      applying = true;

      mutations.forEach(mutation => {
        if (mutation.type === "characterData") {
          translateTextNode(mutation.target);
        }

        mutation.addedNodes.forEach(node => {
          if (node.nodeType === Node.TEXT_NODE) {
            translateTextNode(node);
          } else if (node.nodeType === Node.ELEMENT_NODE) {
            translateElement(node);
          }
        });

        if (mutation.type === "attributes") {
          translateAttributes(mutation.target);
        }
      });

      applying = false;
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: [
        "placeholder",
        "title",
        "aria-label",
        "alt"
      ]
    });
  }

  function connectLanguageControls() {
    document.querySelectorAll(
      "#languageSelect, [data-language-selector]"
    ).forEach(select => {
      select.addEventListener("change", () => {
        applyLanguage(select.value);
      });
    });
  }

  function initialize() {
    currentLanguage = getLanguage();

    connectLanguageControls();
    applyLanguage(currentLanguage);
    watchPageChanges();

    window.SPORTSPHERE_TRANSLATION = {
      applyLanguage,
      getLanguage: () => currentLanguage,
      addTranslations(dictionary) {
        Object.assign(translations.sw, dictionary);
        applyLanguage(currentLanguage);
      }
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }

})();
