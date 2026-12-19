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
  let fullAyahIndex = 0;
  let playbackToken = 0;

  // عنوان ملف الآية
  function getAyahUrl(surahNumber, ayahIndex) {
    const surah = String(surahNumber).padStart(3, "0");
    const ayah = String(ayahIndex + 1).padStart(3, "0");

    return new URL(`./audio/${surah}${ayah}.opus`, document.baseURI);
  }

  async function getAudioCache() {
    return caches.open(AUDIO_CACHE);
  }

  function releaseFullAudioUrl() {
    if (fullAudioUrl) {
      URL.revokeObjectURL(fullAudioUrl);
      fullAudioUrl = null;
    }
  }

  // عدد الآيات المحفوظة
  async function getSavedCount() {
    const cache = await getAudioCache();
    let count = 0;

    for (let i = 0; i < verses.length; i++) {
      const url = getAyahUrl(currentSurah, i);
      const saved = await cache.match(url.href);

      if (saved) count++;
    }

    return count;
  }

  async function updateDownloadStatus() {
    try {
      const count = await getSavedCount();

      if (count === verses.length && verses.length > 0) {
        status.textContent = "✅ السورة محفوظة بالكامل بدون إنترنت";
        deleteButton.disabled = false;
      } else if (count > 0) {
        status.textContent = `تم حفظ ${count} من ${verses.length} آية`;
        deleteButton.disabled = false;
      } else {
        status.textContent = "السورة غير منزلة بعد";
        deleteButton.disabled = true;
      }

      playFullButton.disabled = verses.length === 0;
    } catch (error) {
      status.textContent = "تعذر التحقق من التنزيل";
      console.error(error);
    }
  }

  // تنزيل جميع آيات السورة
  async function downloadCurrentSurah() {
    if (!verses.length) return;

    downloadButton.disabled = true;
    progress.hidden = false;
    progress.value = 0;

    const cache = await getAudioCache();
    let downloaded = 0;

    try {
      status.textContent = "جاري تجهيز التنزيل...";

      for (let i = 0; i < verses.length; i++) {
        const url = getAyahUrl(currentSurah, i);

        // تخطي الآيات المحفوظة بالفعل
        const existing = await cache.match(url.href);

        if (!existing) {
          status.textContent = `جاري تنزيل الآية ${i + 1} من ${verses.length}`;

          const response = await fetch(url.href);

          if (!response.ok) {
            throw new Error(`تعذر تنزيل الآية رقم ${i + 1}`);
          }

          await cache.put(url.href, response.clone());
        }

        downloaded++;

        progress.value = Math.round((downloaded / verses.length) * 100);

        status.textContent = `جاري تنزيل السورة... ${progress.value}%`;
      }

      status.textContent = "✅ تم تنزيل السورة بالكامل";
      progress.value = 100;

      await updateDownloadStatus();
    } catch (error) {
      status.textContent = `فشل التنزيل عند الآية ${downloaded + 1}. يمكنك المحاولة مرة أخرى.`;

      console.error(error);

      await updateDownloadStatus();
    } finally {
      downloadButton.disabled = false;
    }
  }

  // تشغيل آيات السورة بالترتيب
  async function playFullAyah(token) {
    if (token !== playbackToken) return;

    if (fullAyahIndex >= verses.length) {
      fullAudio.pause();
      releaseFullAudioUrl();

      status.textContent = "✅ انتهت السورة";
      return;
    }

    try {
      const url = getAyahUrl(currentSurah, fullAyahIndex);
      const cache = await getAudioCache();

      const saved = await cache.match(url.href);

      if (token !== playbackToken) return;

      fullAudio.pause();
      releaseFullAudioUrl();

      if (saved) {
        const blob = await saved.blob();

        if (token !== playbackToken) return;

        fullAudioUrl = URL.createObjectURL(blob);
        fullAudio.src = fullAudioUrl;

        status.textContent = `🎧 تشغيل بدون إنترنت - الآية ${fullAyahIndex + 1}`;
      } else {
        fullAudio.src = url.href;

        status.textContent = `🎧 تشغيل عبر الإنترنت - الآية ${fullAyahIndex + 1}`;
      }

      fullAudio.load();
      await fullAudio.play();
    } catch (error) {
      if (token !== playbackToken) return;

      status.textContent = `تعذر تشغيل الآية ${fullAyahIndex + 1}`;

      console.error(error);
    }
  }

  function playFullSurah() {
    if (!verses.length) return;

    audio.pause();

    playbackToken++;
    fullAyahIndex = 0;

    playFullAyah(playbackToken);
  }

  function stopFullPlayback() {
    playbackToken++;

    fullAudio.pause();
    fullAudio.removeAttribute("src");
    fullAudio.load();

    releaseFullAudioUrl();
  }

  // الانتقال للآية التالية
  fullAudio.addEventListener("ended", () => {
    fullAyahIndex++;
    playFullAyah(playbackToken);
  });

  // حذف جميع ملفات آيات السورة
  async function deleteCurrentSurah() {
    try {
      stopFullPlayback();

      const cache = await getAudioCache();

      for (let i = 0; i < verses.length; i++) {
        const url = getAyahUrl(currentSurah, i);
        await cache.delete(url.href);
      }

      status.textContent = "🗑️ تم حذف تنزيل السورة";

      progress.hidden = true;
      progress.value = 0;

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

    stopFullPlayback();
  }

  function openHome() {
    stopAudio();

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

  // تشغيل الآيات الفردية بالطريقة القديمة
  function playCurrentAyah() {
    if (currentAyah >= verses.length) {
      audio.pause();
      return;
    }

    stopFullPlayback();

    const url = getAyahUrl(currentSurah, currentAyah);

    audio.src = url.href;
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
