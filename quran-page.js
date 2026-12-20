document.addEventListener("DOMContentLoaded", () => {
  const page = document.createElement("section");
  page.id = "quran-page";
  page.dir = "rtl";
  page.hidden = true;

  page.innerHTML = `
    <div class="quran-header">
      <button id="quran-home" type="button">🏠 الرئيسية</button>
      <h2>📖 القرآن الكريم</h2>
      <input id="quran-search" placeholder="ابحث عن سورة...">
    </div>

    <div id="surah-list"></div>

    <div id="reading-page" style="display:none">
      <button id="back-surahs" type="button">← السور</button>
      <h2 id="reading-title"></h2>

            <div class="gold-player quran-gold-player">
        <div class="player-heading">
          <span class="player-icon">☪</span>
          <h2>مشغل القرآن الكريم</h2>
          <p>استمع إلى تلاوة القرآن الكريم</p>
        </div>
        <div class="player-art" aria-hidden="true">
          <div class="player-art-circle">﷽</div>
          <div class="player-equalizer"><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
        </div>
        <div class="player-info">
          <h3 id="playerSurahName">سورة الفاتحة</h3>
          <p id="playerReaderName">مشاري العفاسي</p>
        </div>
        <div class="player-selectors">
          <label for="audioSurah">اختر السورة</label>
          <select id="audioSurah">
              <option value="1">الفاتحة</option>
              <option value="2">البقرة</option>
              <option value="3">آل عمران</option>
              <option value="4">النساء</option>
              <option value="5">المائدة</option>
              <option value="6">الأنعام</option>
              <option value="7">الأعراف</option>
              <option value="8">الأنفال</option>
              <option value="9">التوبة</option>
              <option value="10">يونس</option>
              <option value="11">هود</option>
              <option value="12">يوسف</option>
              <option value="13">الرعد</option>
              <option value="14">إبراهيم</option>
              <option value="15">الحجر</option>
              <option value="16">النحل</option>
              <option value="17">الإسراء</option>
              <option value="18">الكهف</option>
              <option value="19">مريم</option>
              <option value="20">طه</option>
              <option value="21">الأنبياء</option>
              <option value="22">الحج</option>
              <option value="23">المؤمنون</option>
              <option value="24">النور</option>
              <option value="25">الفرقان</option>
              <option value="26">الشعراء</option>
              <option value="27">النمل</option>
              <option value="28">القصص</option>
              <option value="29">العنكبوت</option>
              <option value="30">الروم</option>
              <option value="31">لقمان</option>
              <option value="32">السجدة</option>
              <option value="33">الأحزاب</option>
              <option value="34">سبأ</option>
              <option value="35">فاطر</option>
              <option value="36">يس</option>
              <option value="37">الصافات</option>
              <option value="38">ص</option>
              <option value="39">الزمر</option>
              <option value="40">غافر</option>
              <option value="41">فصلت</option>
              <option value="42">الشورى</option>
              <option value="43">الزخرف</option>
              <option value="44">الدخان</option>
              <option value="45">الجاثية</option>
              <option value="46">الأحقاف</option>
              <option value="47">محمد</option>
              <option value="48">الفتح</option>
              <option value="49">الحجرات</option>
              <option value="50">ق</option>
              <option value="51">الذاريات</option>
              <option value="52">الطور</option>
              <option value="53">النجم</option>
              <option value="54">القمر</option>
              <option value="55">الرحمن</option>
              <option value="56">الواقعة</option>
              <option value="57">الحديد</option>
              <option value="58">المجادلة</option>
              <option value="59">الحشر</option>
              <option value="60">الممتحنة</option>
              <option value="61">الصف</option>
              <option value="62">الجمعة</option>
              <option value="63">المنافقون</option>
              <option value="64">التغابن</option>
              <option value="65">الطلاق</option>
              <option value="66">التحريم</option>
              <option value="67">الملك</option>
              <option value="68">القلم</option>
              <option value="69">الحاقة</option>
              <option value="70">المعارج</option>
              <option value="71">نوح</option>
              <option value="72">الجن</option>
              <option value="73">المزمل</option>
              <option value="74">المدثر</option>
              <option value="75">القيامة</option>
              <option value="76">الإنسان</option>
              <option value="77">المرسلات</option>
              <option value="78">النبأ</option>
              <option value="79">النازعات</option>
              <option value="80">عبس</option>
              <option value="81">التكوير</option>
              <option value="82">الانفطار</option>
              <option value="83">المطففين</option>
              <option value="84">الانشقاق</option>
              <option value="85">البروج</option>
              <option value="86">الطارق</option>
              <option value="87">الأعلى</option>
              <option value="88">الغاشية</option>
              <option value="89">الفجر</option>
              <option value="90">البلد</option>
              <option value="91">الشمس</option>
              <option value="92">الليل</option>
              <option value="93">الضحى</option>
              <option value="94">الشرح</option>
              <option value="95">التين</option>
              <option value="96">العلق</option>
              <option value="97">القدر</option>
              <option value="98">البينة</option>
              <option value="99">الزلزلة</option>
              <option value="100">العاديات</option>
              <option value="101">القارعة</option>
              <option value="102">التكاثر</option>
              <option value="103">العصر</option>
              <option value="104">الهمزة</option>
              <option value="105">الفيل</option>
              <option value="106">قريش</option>
              <option value="107">الماعون</option>
              <option value="108">الكوثر</option>
              <option value="109">الكافرون</option>
              <option value="110">النصر</option>
              <option value="111">المسد</option>
              <option value="112">الإخلاص</option>
              <option value="113">الفلق</option>
              <option value="114">الناس</option>
          </select>
          <label for="audioReader">اختر القارئ</label>
          <select id="audioReader">
            <option value="ar.alafasy">مشاري العفاسي</option>
            <option value="ar.abdurrahmaansudais">عبدالرحمن السديس</option>
            <option value="ar.mahermuaiqly">ماهر المعيقلي</option>
          </select>
        </div>
        <div class="player-progress">
          <input id="audioProgress" type="range" min="0" max="100" value="0" step="0.1" aria-label="تقدم التلاوة">
          <div class="player-times"><span id="audioCurrentTime">00:00</span><span id="audioDuration">00:00</span></div>
        </div>
        <div class="player-controls">
          <button type="button" onclick="previousSurah()" aria-label="السورة السابقة">⏮</button>
          <button type="button" id="audioPlayBtn" class="main-play-btn" onclick="toggleQuranAudio()" aria-label="تشغيل">▶</button>
          <button type="button" onclick="nextSurah()" aria-label="السورة التالية">⏭</button>
        </div>
        <div class="player-extra">
          <button type="button" id="audioRepeatBtn" onclick="toggleAudioRepeat()">🔁 التكرار: متوقف</button>
          <div class="volume-control"><span>🔊</span><input id="audioVolume" type="range" min="0" max="1" step="0.05" value="1" aria-label="مستوى الصوت"></div>
        </div>
        <p id="audioStatus" class="audio-status" aria-live="polite">اختر السورة والقارئ ثم اضغط تشغيل</p>
        <audio id="quranAudio" preload="none"></audio>
      </div>

      <div class="quran-player">
        <h3>🎧 تشغيل الآيات آيةً بآية</h3>
        <audio id="quran-ayah-audio" controls preload="none"></audio>
        <button id="play-quran" type="button">▶ تشغيل الآية الحالية</button>
        <button id="stop-quran" type="button">⏹ إيقاف</button>
        <button id="download-surah" class="download-surah-btn" type="button">⬇ تنزيل السورة للاستماع بدون إنترنت</button>
        <p id="download-surah-status" role="status" aria-live="polite">نزّل السورة مرة واحدة لتعمل آياتها بدون إنترنت.</p>
      </div>

      <div id="ayah-list"></div>
    </div>
  `;

  document.body.appendChild(page);
  if (typeof setupGoldAudioPlayer === "function") setupGoldAudioPlayer();

  const main = document.querySelector("main");
  const footer = document.querySelector("footer");
  const list = document.getElementById("surah-list");
  const reading = document.getElementById("reading-page");
  const search = document.getElementById("quran-search");
  const audio = document.getElementById("quran-ayah-audio");
  const ayahList = document.getElementById("ayah-list");

  let currentSurah = 1;
  let currentAyah = 0;
  let verses = [];

  // Open this Quran page when the home menu's Quran button is pressed.
  window.openQuran = function () {
    if (main) main.hidden = true;
    if (footer) footer.hidden = true;
    page.hidden = false;
    page.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Return to the app's home screen.
  document.getElementById("quran-home").addEventListener("click", () => {
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    page.hidden = true;
    if (main) main.hidden = false;
    if (footer) footer.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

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

      item.addEventListener("click", () => openSurah(index + 1, surah));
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

    document.getElementById("reading-title").textContent = surah[0];
    const playerSurah = document.getElementById("audioSurah");
    if (playerSurah) {
      playerSurah.value = String(number);
      if (typeof updatePlayerInfo === "function") updatePlayerInfo();
    }
    ayahList.innerHTML = "";

    verses.forEach((ayah, index) => {
      const p = document.createElement("p");
      p.className = "quran-ayah";
      p.textContent = ayah.text + " ۝" + ayah.number;

      p.addEventListener("click", () => {
        currentAyah = index;
        playCurrentAyah();
      });

      ayahList.appendChild(p);
    });
  }

  // Download all ayah audio files for the selected surah into the app cache.
  // The cache name must match the active cache in service-worker.js.
  const downloadButton = document.getElementById("download-surah");
  const downloadStatus = document.getElementById("download-surah-status");

  async function downloadCurrentSurah() {
    if (!verses.length) {
      downloadStatus.textContent = "افتح سورة أولاً ثم اضغط تنزيل.";
      return;
    }

    if (!("caches" in window)) {
      downloadStatus.textContent = "التنزيل للاستخدام بدون إنترنت يحتاج تثبيت التطبيق كـ PWA وفتح الموقع عبر HTTPS.";
      return;
    }

    const surahAtStart = currentSurah;
    const verseCount = verses.length;
    const cacheName = "muslim-quran-audio-v1";
    downloadButton.disabled = true;
    let saved = 0;

    try {
      const cache = await caches.open(cacheName);
      for (let i = 1; i <= verseCount; i++) {
        const surahNumber = String(surahAtStart).padStart(3, "0");
        const ayahNumber = String(i).padStart(3, "0");
        const fileUrl = new URL(`./audio/${surahNumber}${ayahNumber}.opus`, document.baseURI);
        const request = new Request(fileUrl.href, { method: "GET" });
        const alreadyCached = await cache.match(request);

        if (!alreadyCached) {
          const response = await fetch(request);
          if (!response.ok) {
            throw new Error(`تعذر تنزيل الآية ${i} (HTTP ${response.status})`);
          }
          await cache.put(request, response.clone());
        }

        saved++;
        downloadStatus.textContent = `جاري تنزيل السورة... ${saved} من ${verseCount} آية`;
      }

      downloadStatus.textContent = `✓ تم حفظ السورة (${verseCount} آية) على جهازك، ويمكن تشغيلها بدون إنترنت.`;
    } catch (error) {
      console.error("Surah download failed:", error);
      downloadStatus.textContent = `تعذر إكمال التنزيل بعد ${saved} من ${verseCount} آية. تأكد من وجود ملفات السورة داخل مجلد audio واتصال الإنترنت ثم أعد المحاولة.`;
    } finally {
      downloadButton.disabled = false;
    }
  }

  downloadButton.addEventListener("click", downloadCurrentSurah);

  function playCurrentAyah() {
    if (currentAyah >= verses.length) {
      audio.pause();
      return;
    }

    const surahNumber = String(currentSurah).padStart(3, "0");
    const ayahNumber = String(currentAyah + 1).padStart(3, "0");
    const file = `./audio/${surahNumber}${ayahNumber}.opus`;

    audio.src = file;
    audio.load();

    document.querySelectorAll(".quran-ayah").forEach((item) => {
      item.classList.remove("active-ayah");
    });

    const currentElement = ayahList.children[currentAyah];

    if (currentElement) {
      currentElement.classList.add("active-ayah");
      currentElement.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    audio.play().catch(() => {
      alert("تعذر تشغيل ملف الصوت. تأكد من وجود الملف داخل مجلد audio.");
    });
  }

  document.getElementById("play-quran").addEventListener("click", () => {
    if (!verses.length) return;
    playCurrentAyah();
  });

  document.getElementById("stop-quran").addEventListener("click", () => {
    audio.pause();
    audio.currentTime = 0;
  });

  audio.addEventListener("ended", () => {
    currentAyah++;
    if (currentAyah < verses.length) {
      playCurrentAyah();
    }
  });

  document.getElementById("back-surahs").addEventListener("click", () => {
    audio.pause();
    audio.removeAttribute("src");
    audio.load();

    reading.style.display = "none";
    list.style.display = "block";
    search.style.display = "block";
  });

  search.addEventListener("input", () => {
    showSurahs(search.value.trim());
  });

  showSurahs();
});
