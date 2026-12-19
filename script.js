
const matches = [
  {
    league: "ENGLISH PREMIER LEAGUE",
    home: "Arsenal",
    away: "Chelsea",
    time: "Demo fixture"
  },
  {
    league: "SPANISH LA LIGA",
    home: "Barcelona",
    away: "Real Madrid",
    time: "Demo fixture"
  },
  {
    league: "ITALIAN SERIE A",
    home: "Inter Milan",
    away: "AC Milan",
    time: "Demo fixture"
  },
  {
    league: "GERMAN BUNDESLIGA",
    home: "Bayern",
    away: "Dortmund",
    time: "Demo fixture"
  }
];

const matchList = document.getElementById("matchList");

if (matchList) {
  matchList.innerHTML = matches.map(match => `
    <article class="match-card">
      <div class="match-league">${match.league}</div>
      <div class="teams">
        <div class="team">${match.home}</div>
        <span class="vs">VS</span>
        <div class="team">${match.away}</div>
      </div>
      <div class="match-time">${match.time}</div>
    </article>
  `).join("");
}

const menuBtn = document.getElementById("menuBtn");
const navigation = document.getElementById("navigation");
const leftSidebar = document.getElementById("leftSidebar");

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    navigation.classList.toggle("open");
    leftSidebar.classList.toggle("open");
  });
}

document.querySelectorAll("#navigation a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    leftSidebar.classList.remove("open");
  });
});
