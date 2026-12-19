
const matches = [
  {
    league: "ENGLISH PREMIER LEAGUE",
    home: "Arsenal",
    away: "Chelsea",
    time: "Fixture information coming soon"
  },
  {
    league: "SPANISH LA LIGA",
    home: "Barcelona",
    away: "Real Madrid",
    time: "Fixture information coming soon"
  },
  {
    league: "ITALIAN SERIE A",
    home: "Inter Milan",
    away: "AC Milan",
    time: "Fixture information coming soon"
  },
  {
    league: "GERMAN BUNDESLIGA",
    home: "Bayern Munich",
    away: "Borussia Dortmund",
    time: "Fixture information coming soon"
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

// Highlight the selected navigation link
document.querySelectorAll(".main-nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".main-nav a").forEach(item => {
      item.classList.remove("active");
    });

    link.classList.add("active");
  });
});

// Highlight the selected bottom navigation link
document.querySelectorAll(".bottom-nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".bottom-nav a").forEach(item => {
      item.classList.remove("active");
    });

    link.classList.add("active");
  });
});
