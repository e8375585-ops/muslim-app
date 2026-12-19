document.addEventListener("DOMContentLoaded", () => {
  const main = document.querySelector("main");
  if (!main) return;

  const page = document.createElement("section");
  page.id = "quran-page";
  page.dir = "rtl";
  page.hidden = true;

  page.innerHTML = `
    <div class="quran-header">
      <button id="quran-home">🏠 الرئيسية</button>
      <h2>📖 القرآن الكريم</h2>
      <input id="quran-search" placeholder="ابحث عن سورة...">
    </div>

    <div id="surah-list"></div>

    <div id="reading-page" style="display:none">
      <button id="back-surahs">← السور</button>
      <h2 id="reading-title"></h2>

      <div class="quran-player">
        <h3>🎧 تلاوة محمود خليل الحصري</h3>
        <audio id="quran-audio" controls preload="none"></audio>
        <button id="play-quran">▶ تشغيل التلاوة</button>
        <button id="stop-quran">⏹ إيقاف</button>
      </div>

      <div id="ayah-list"></div>
    </div>
  `;

  main.appendChild(page);

  const list = page.querySelector("#surah-list");
  const reading = page.querySelector("#reading-page");
  const search = page.querySelector("#quran-search");
  const audio = page.querySelector("#quran-audio");
  const ayahList = page.querySelector("#ayah-list");

  const homeElements = [
    document.querySelector(".hero"),
    document.querySelector(".prayer-box"),
    document.querySelector(".home-menu"),
  ].filter(Boolean);

  let previousVisibility = [];
  let currentSurah = 1;
  let currentAyah = 0;
  let verses = [];

  function openHome() {
    audio.pause();
    audio.removeAttribute("src");
    audio.load();

    page.hidden = true;

    homeElements.forEach((element, index) => {
      element.hidden = previousVisibility[index] ?? false;
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  window.openQuranReader = function () {
    previousVisibility = homeElements.map((element) => element.hidden);

    homeElements.forEach((element) => {
      element.hidden = true;
    });

    page.hidden = false;
    list.style.display = "block";
    search.style.display = "block";
    reading.style.display = "none";

    showSurahs();

    page.scrollIntoView({
      behavior: "smooth",
    });
  };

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
      item.onclick = () => openSurah(index + 1, surah);

      list.appendChild(item);
    });
  }

  function openSurah(number, surah) {
    verses = quranData[String(number)];

    if (!verses) {
      alert("السورة غير موجودة في البيانات");
      return;
    }

    audio.pause();
    audio.removeAttribute("src");
    audio.load();

    currentSurah = number;
    currentAyah = 0;

    list.style.display = "none";
    search.style.display = "none";
    reading.style.display = "block";

    page.querySelector("#reading-title").textContent = surah[0];

    ayahList.innerHTML = "";

    verses.forEach((ayah, index) => {
      const p = document.createElement("p");
      p.className = "quran-ayah";
      p.textContent = ayah.text + " ۝" + ayah.number;

      p.onclick = () => {
        currentAyah = index;
        playCurrentAyah();
      };

      ayahList.appendChild(p);
    });
  }

  function playCurrentAyah() {
    if (currentAyah >= verses.length) {
      audio.pause();
      return;
    }

    const surahNumber = String(currentSurah).padStart(3, "0");
    const ayahNumber = String(currentAyah + 1).padStart(3, "0");

    audio.src = `./audio/${surahNumber}${ayahNumber}.opus`;
    audio.load();

    document.querySelectorAll(".quran-ayah").forEach((item) => {
      item.classList.remove("active-ayah");
    });

    const currentElement = ayahList.children[currentAyah];

    if (currentElement) {
      currentElement.classList.add("active-ayah");

      currentElement.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }

    audio.play().catch(() => {
      alert("تعذر تشغيل ملف الصوت. تأكد من وجود الملف داخل مجلد audio.");
    });
  }

  page.querySelector("#play-quran").onclick = () => {
    if (verses.length) playCurrentAyah();
  };

  page.querySelector("#stop-quran").onclick = () => {
    audio.pause();
    audio.currentTime = 0;
  };

  audio.addEventListener("ended", () => {
    currentAyah++;

    if (currentAyah < verses.length) {
      playCurrentAyah();
    }
  });

  page.querySelector("#back-surahs").onclick = () => {
    audio.pause();
    audio.removeAttribute("src");
    audio.load();

    reading.style.display = "none";
    list.style.display = "block";
    search.style.display = "block";
  };

  page.querySelector("#quran-home").onclick = openHome;

  search.addEventListener("input", () => {
    showSurahs(search.value.trim());
  });

  showSurahs();
});
