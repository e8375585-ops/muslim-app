document.addEventListener("DOMContentLoaded", () => {
  const page = document.createElement("section");
  page.id = "quran-page";
  page.dir = "rtl";

  page.innerHTML = `
    <div class="quran-header">
      <h2>📖 القرآن الكريم</h2>
      <p>كلام الله نور القلوب</p>
      <input
        type="search"
        id="quran-search"
        placeholder="ابحث عن سورة..."
      >
    </div>
    <div id="surah-list"></div>
  `;

  document.body.appendChild(page);

  const list = document.getElementById("surah-list");
  const search = document.getElementById("quran-search");

  function showSurahs(query = "") {
    list.innerHTML = "";

    quranSurahs.forEach((surah, index) => {
      if (!surah[0].includes(query)) return;

      const item = document.createElement("div");
      item.className = "surah-item";

      const title = document.createElement("h3");
      title.textContent = `${index + 1}. ${surah[0]}`;

      const info = document.createElement("p");
      info.textContent = `${surah[1]} آية • ${surah[2]}`;

      item.append(title, info);
      list.appendChild(item);
    });
  }

  search.addEventListener("input", () => {
    showSurahs(search.value.trim());
  });

  showSurahs();
});
