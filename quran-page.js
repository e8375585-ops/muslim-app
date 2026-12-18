document.addEventListener("DOMContentLoaded", () => {
  const page = document.createElement("section");
  page.id = "quran-page";
  page.dir = "rtl";

  page.innerHTML = `
    <div class="quran-header">
      <h2>📖 القرآن الكريم</h2>
      <input id="quran-search" placeholder="ابحث عن سورة...">
    </div>
    <div id="surah-list"></div>
    <div id="reading-page" style="display:none">
      <button id="back-surahs">← السور</button>
      <h2 id="reading-title"></h2>
      <div id="ayah-list"></div>
    </div>
  `;

  document.body.appendChild(page);

  const list = document.getElementById("surah-list");
  const reading = document.getElementById("reading-page");
  const search = document.getElementById("quran-search");

  function showSurahs(query = "") {
    list.innerHTML = "";

    quranSurahs.forEach((surah, index) => {
      if (!surah[0].includes(query)) return;

      const item = document.createElement("div");
      item.className = "surah-item";
      item.innerHTML = `
        <h3>${index + 1}. ${surah[0]}</h3>
        <p>${surah[1]} آية • ${surah[2]}</p>
      `;

      item.onclick = () => openSurah(index + 1, surah);
      list.appendChild(item);
    });
  }

  function openSurah(number, surah) {
    const verses = quranData[String(number)];

    if (!verses) {
      alert("السورة غير موجودة في البيانات");
      return;
    }

    list.style.display = "none";
    search.style.display = "none";
    reading.style.display = "block";

    document.getElementById("reading-title").textContent = surah[0];

    const ayahList = document.getElementById("ayah-list");
    ayahList.innerHTML = "";

    verses.forEach((ayah) => {
      const p = document.createElement("p");
      p.className = "quran-ayah";
      p.textContent = ayah.text + " ۝" + ayah.number;
      ayahList.appendChild(p);
    });
  }

  document.getElementById("back-surahs").onclick = () => {
    reading.style.display = "none";
    list.style.display = "block";
    search.style.display = "block";
  };

  search.addEventListener("input", () => {
    showSurahs(search.value.trim());
  });

  showSurahs();
});
