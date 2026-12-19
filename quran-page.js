document.addEventListener("DOMContentLoaded", () => {
  const main = document.querySelector("main");
  if (!main) return;

  const AUDIO_CACHE = "muslim-audio-v1";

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

        <button id="play-quran">▶ تشغيل الآيات</button>
        <button id="stop-quran">⏹ إيقاف</button>
      </div>

      <div class="quran-download">
        <h3>⬇️ تنزيل السورة كاملة</h3>

        <audio id="full-surah-audio" controls preload="none"></audio>

        <button id="download-surah">⬇️ تنزيل السورة</button>
        <button id="play-downloaded-surah">▶ تشغيل السورة كاملة</button>
        <button id="delete-surah">🗑️ حذف التنزيل</button>

        <p id="surah-download-status">
          يمكنك تنزيل السورة للاستماع إليها بدون إنترنت.
        </p>

        <progress id="surah-download-progress"
          value="0" max="100" hidden></progress>
      </div>

      <div id="ayah-list"></div>
    </div>
  `;

  main.appendChild(page);

  const list = page.querySelector("#surah-list");
  const reading = page.querySelector("#reading-page");
  const search = page.querySelector("#quran-search");

  const audio = page.querySelector("#quran-audio");
  const fullAudio = page.querySelector("#full-surah-audio");

  const ayahList = page.querySelector("#ayah-list");

  const status = page.querySelector("#surah-download-status");
  const progress = page.querySelector("#surah-download-progress");

  const downloadButton = page.querySelector("#download-surah");
  const playFullButton = page.querySelector("#play-downloaded-surah");
  const deleteButton = page.querySelector("#delete-surah");

  const homeElements = [
    document.querySelector(".hero"),
    document.querySelector(".prayer-box"),
    document.querySelector(".home-menu"),
  ].filter(Boolean);

  let previousVisibility = [];
  let currentSurah = 1;
  let currentAyah = 0;
  let verses = [];
  let fullAudioUrl = null;

  function getFullSurahUrl(number) {
    const surahNumber = String(number).padStart(3, "0");
    return new URL(`./audio/${surahNumber}000.opus`, document.baseURI);
  }

  async function getAudioCache() {
    return caches.open(AUDIO_CACHE);
  }

  async function updateDownloadStatus() {
    try {
      const cache = await getAudioCache();
      const url = getFullSurahUrl(currentSurah);
      const saved = await cache.match(url.href);

      if (saved) {
        status.textContent = "✅ السورة محفوظة على جهازك";
        playFullButton.disabled = false;
        deleteButton.disabled = false;
      } else {
        status.textContent = "السورة غير منزلة بعد";
        playFullButton.disabled = false;
        deleteButton.disabled = true;
      }
    } catch (error) {
      status.textContent = "تعذر التحقق من حالة التنزيل";
      console.error(error);
    }
  }

  async function downloadCurrentSurah() {
    const url = getFullSurahUrl(currentSurah);

    downloadButton.disabled = true;
    progress.hidden = false;
    progress.value = 0;

    status.textContent = "جاري الاتصال بالخادم...";

    try {
      const response = await fetch(url.href);

      if (!response.ok) {
        throw new Error("ملف السورة غير موجود");
      }

      const contentLength = Number(response.headers.get("content-length"));

      let blob;

      if (response.body && contentLength) {
        const reader = response.body.getReader();
        const chunks = [];
        let received = 0;

        while (true) {
          const result = await reader.read();

          if (result.done) break;

          chunks.push(result.value);
          received += result.value.length;

          progress.value = Math.round((received / contentLength) * 100);

          status.textContent = `جاري تنزيل السورة... ${progress.value}%`;
        }

        blob = new Blob(chunks, {
          type: "audio/ogg",
        });
      } else {
        blob = await response.blob();
        progress.value = 100;
      }

      const savedResponse = new Response(blob, {
        headers: {
          "Content-Type": "audio/ogg",
        },
      });

      const cache = await getAudioCache();
      await cache.put(url.href, savedResponse);

      status.textContent = "✅ تم تنزيل السورة بنجاح";
      progress.value = 100;

      await updateDownloadStatus();
    } catch (error) {
      status.textContent = "فشل التنزيل. تأكد من الإنترنت ووجود ملف السورة.";

      console.error(error);
    } finally {
      downloadButton.disabled = false;
    }
  }

  async function playFullSurah() {
    try {
      const url = getFullSurahUrl(currentSurah);
      const cache = await getAudioCache();

      const saved = await cache.match(url.href);

      fullAudio.pause();

      if (fullAudioUrl) {
        URL.revokeObjectURL(fullAudioUrl);
        fullAudioUrl = null;
      }

      if (saved) {
        const blob = await saved.blob();

        fullAudioUrl = URL.createObjectURL(blob);
        fullAudio.src = fullAudioUrl;

        status.textContent = "🎧 تشغيل السورة المحفوظة بدون إنترنت";
      } else {
        fullAudio.src = url.href;
        status.textContent = "🎧 تشغيل السورة عبر الإنترنت";
      }

      await fullAudio.play();
    } catch (error) {
      status.textContent = "تعذر تشغيل السورة";
      console.error(error);
    }
  }

  async function deleteCurrentSurah() {
    try {
      const cache = await getAudioCache();
      const url = getFullSurahUrl(currentSurah);

      const deleted = await cache.delete(url.href);

      if (deleted) {
        status.textContent = "تم حذف تنزيل السورة";
      } else {
        status.textContent = "السورة غير محفوظة";
      }

      await updateDownloadStatus();
    } catch (error) {
      status.textContent = "تعذر حذف التنزيل";
      console.error(error);
    }
  }

  function stopAudio() {
    audio.pause();
    audio.removeAttribute("src");
    audio.load();

    fullAudio.pause();
  }

  function openHome() {
    stopAudio();

    if (fullAudioUrl) {
      URL.revokeObjectURL(fullAudioUrl);
      fullAudioUrl = null;
    }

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

      item.onclick = () => {
        openSurah(index + 1, surah);
      };

      list.appendChild(item);
    });
  }

  function openSurah(number, surah) {
    verses = quranData[String(number)];

    if (!verses) {
      alert("السورة غير موجودة في البيانات");
      return;
    }

    stopAudio();

    if (fullAudioUrl) {
      URL.revokeObjectURL(fullAudioUrl);
      fullAudioUrl = null;
    }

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

    progress.hidden = true;
    progress.value = 0;

    updateDownloadStatus();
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
      alert("تعذر تشغيل الآية. تأكد من وجود ملف الصوت داخل مجلد audio.");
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
    stopAudio();

    if (fullAudioUrl) {
      URL.revokeObjectURL(fullAudioUrl);
      fullAudioUrl = null;
    }

    reading.style.display = "none";
    list.style.display = "block";
    search.style.display = "block";
  };

  page.querySelector("#quran-home").onclick = openHome;

  search.addEventListener("input", () => {
    showSurahs(search.value.trim());
  });

  downloadButton.onclick = downloadCurrentSurah;
  playFullButton.onclick = playFullSurah;
  deleteButton.onclick = deleteCurrentSurah;

  showSurahs();
});
