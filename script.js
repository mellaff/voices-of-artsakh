let allWords = [];
let currentAudio = null;

const grid = document.getElementById("grid");
const counter = document.getElementById("counter");
const search = document.getElementById("search");
const themeFilter = document.getElementById("themeFilter");

function playClip(src) {
  if (currentAudio) currentAudio.pause();
  currentAudio = new Audio(src);
  currentAudio.play();
}

function render() {
  const q = search.value.trim().toLowerCase();
  const theme = themeFilter.value;

  const filtered = allWords.filter((w) => {
    const matchesTheme = !theme || w.theme === theme;
    const hay = `${w.english} ${w.standard} ${w.dialect} ${w.pronunciation}`.toLowerCase();
    return matchesTheme && (!q || hay.includes(q));
  });

  grid.innerHTML = filtered.map((w) => `
    <div class="card">
      <div class="theme">${w.theme || ""}</div>
      <div class="dialect">${w.dialect}</div>
      <div class="pron">${w.pronunciation || ""}</div>
      <div><strong>EN:</strong> ${w.english || ""}</div>
      <div><strong>Standard:</strong> ${w.standard || ""}</div>
      ${w.audio ? `<button onclick="playClip('${w.audio.trim()}')">▶ Listen</button>` : ""}
    </div>
  `).join("");
}

Papa.parse("words.csv", {
  download: true,
  header: true,
  skipEmptyLines: true,
  complete: ({ data }) => {
    allWords = data.filter((w) => (w.dialect || "").trim() !== "");
    counter.textContent = `${allWords.length} documented Artsakh entries (out of ${data.length} starter rows).`;

    const themes = [...new Set(allWords.map((w) => w.theme).filter(Boolean))];
    themes.forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t;
      opt.textContent = t;
      themeFilter.appendChild(opt);
    });
    render();
  }
});

search.addEventListener("input", render);
themeFilter.addEventListener("change", render);
