function openSection(name) {
  alert("قريباً سيتم إضافة قسم " + name);
}

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeBtn.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    themeBtn.textContent = "🌙";
    localStorage.setItem("theme", "light");
  }
});

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeBtn.textContent = "☀️";
}

let tasbeehCount = Number(localStorage.getItem("tasbeehCount")) || 0;

const countElement = document.getElementById("tasbeehCount");
const zekrSelect = document.getElementById("zekrSelect");

function updateTasbeeh() {
  countElement.textContent = tasbeehCount;
  localStorage.setItem("tasbeehCount", tasbeehCount);
}

function increaseTasbeeh() {
  tasbeehCount++;
  updateTasbeeh();

  if (navigator.vibrate) {
    navigator.vibrate(30);
  }
}

function resetTasbeeh() {
  tasbeehCount = 0;
  updateTasbeeh();
}

function openSabha() {
  document.getElementById("tasbeehSection").hidden = false;
  document.getElementById("tasbeehSection").scrollIntoView({
    behavior: "smooth",
  });
  updateTasbeeh();
}

function closeSabha() {
  document.getElementById("tasbeehSection").hidden = true;
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

updateTasbeeh();

const surahSelect = document.getElementById("surahSelect");
const quranContent = document.getElementById("quranContent");
const quranLoading = document.getElementById("quranLoading");

// تحميل قائمة السور
async function loadSurahs() {
  try {
    quranLoading.textContent = "جاري تحميل السور...";

    const response = await fetch("https://api.alquran.cloud/v1/surah");

    if (!response.ok) {
      throw new Error("فشل تحميل السور");
    }

    const result = await response.json();

    result.data.forEach((surah) => {
      const option = document.createElement("option");
      option.value = surah.number;
      option.textContent = `${surah.number}. ${surah.name}`;
      surahSelect.appendChild(option);
    });

    quranLoading.textContent = "اختر سورة للقراءة";
  } catch (error) {
    quranLoading.textContent = "تعذر الاتصال بالإنترنت. حاول مرة أخرى.";
  }
}

// تحميل آيات السورة
async function loadSurah(number) {
  try {
    quranLoading.textContent = "جاري تحميل الآيات...";
    quranContent.textContent = "";

    const response = await fetch(
      `https://api.alquran.cloud/v1/surah/${number}`,
    );

    if (!response.ok) {
      throw new Error("فشل تحميل السورة");
    }

    const result = await response.json();

    result.data.ayahs.forEach((ayah) => {
      const span = document.createElement("span");
      span.className = "quran-ayah";
      span.textContent = ayah.text + " ";

      const numberSpan = document.createElement("span");
      numberSpan.className = "ayah-number";
      numberSpan.textContent = `۞ ${ayah.numberInSurah}`;

      quranContent.appendChild(span);
      quranContent.appendChild(numberSpan);
    });

    quranLoading.textContent = result.data.name;
  } catch (error) {
    quranLoading.textContent =
      "تعذر تحميل السورة. تحقق من الإنترنت وحاول مجددًا.";
  }
}

// عند اختيار سورة
surahSelect.addEventListener("change", function () {
  if (this.value) {
    loadSurah(this.value);
  }
});

// فتح شاشة القرآن
function openQuran() {
  document.getElementById("quranSection").hidden = false;

  document.getElementById("quranSection").scrollIntoView({
    behavior: "smooth",
  });

  if (surahSelect.options.length <= 1) {
    loadSurahs();
  }
}

// الرجوع للرئيسية
function closeQuran() {
  document.getElementById("quranSection").hidden = true;

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

const azkarData = {
  morning: [
    {
      text: "أصبحنا وأصبح الملك لله والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.",
      count: 1,
    },
    { text: "سبحان الله وبحمده", count: 100 },
    { text: "أستغفر الله وأتوب إليه", count: 100 },
    { text: "رضيت بالله ربًا وبالإسلام دينًا وبمحمد ﷺ نبيًا", count: 3 },
  ],

  evening: [
    {
      text: "أمسينا وأمسى الملك لله والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.",
      count: 1,
    },
    { text: "سبحان الله وبحمده", count: 100 },
    { text: "أستغفر الله وأتوب إليه", count: 100 },
  ],

  prayer: [
    { text: "أستغفر الله", count: 3 },
    {
      text: "اللهم أنت السلام ومنك السلام تباركت يا ذا الجلال والإكرام",
      count: 1,
    },
    { text: "سبحان الله", count: 33 },
    { text: "الحمد لله", count: 33 },
    { text: "الله أكبر", count: 33 },
  ],

  sleep: [
    { text: "باسمك اللهم أموت وأحيا", count: 1 },
    { text: "سبحان الله", count: 33 },
    { text: "الحمد لله", count: 33 },
    { text: "الله أكبر", count: 34 },
  ],
};

function getAzkarProgress() {
  return JSON.parse(localStorage.getItem("azkarProgress") || "{}");
}

function saveAzkarProgress(progress) {
  localStorage.setItem("azkarProgress", JSON.stringify(progress));
}

function renderAzkar() {
  function renderAzkar() {
    const category = document.getElementById("azkarCategory").value;
    const list = document.getElementById("azkarList");
    const progress = getAzkarProgress();

    list.textContent = "";

    azkarData[category].forEach((zekr, index) => {
      const key = category + "_" + index;
      const current = progress[key] || 0;

      const card = document.createElement("div");
      card.className = "zekr-card";

      const text = document.createElement("div");
      text.className = "zekr-text";
      text.textContent = zekr.text;

      const counter = document.createElement("div");
      counter.className = "zekr-counter";
      counter.textContent = `${current} / ${zekr.count}`;

      const favorite = document.createElement("button");
      favorite.textContent = "⭐ إضافة للمفضلة";

      favorite.addEventListener("click", () => {
        saveFavorite("ذكر", zekr.text, "ذكر");
      });

      const button = document.createElement("button");
      button.textContent = "تسبيح";

      button.addEventListener("click", () => {
        const updated = getAzkarProgress();
        const value = updated[key] || 0;

        if (value < zekr.count) {
          updated[key] = value + 1;
          saveAzkarProgress(updated);
          renderAzkar();

          if (navigator.vibrate) navigator.vibrate(30);
        }
      });

      const reset = document.createElement("button");
      reset.textContent = "إعادة";

      reset.addEventListener("click", () => {
        const updated = getAzkarProgress();
        updated[key] = 0;
        saveAzkarProgress(updated);
        renderAzkar();
      });

      card.append(text, counter, favorite, button, reset);
      list.appendChild(card);
    });
  }
}

function openAzkar() {
  document.getElementById("azkarSection").hidden = false;
  renderAzkar();

  document.getElementById("azkarSection").scrollIntoView({
    behavior: "smooth",
  });
}

function closeAzkar() {
  document.getElementById("azkarSection").hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document
  .getElementById("azkarCategory")
  .addEventListener("change", renderAzkar);

const prayerNames = {
  Fajr: "الفجر",
  Sunrise: "الشروق",
  Dhuhr: "الظهر",
  Asr: "العصر",
  Maghrib: "المغرب",
  Isha: "العشاء",
};

async function loadPrayerTimes() {
  const city = document.getElementById("cityInput").value.trim();
  const country = document.getElementById("countrySelect").value.trim();
  const loading = document.getElementById("prayerLoading");
  const container = document.getElementById("prayerTimes");
  const location = document.getElementById("prayerLocation");

  if (!city || !country) {
    loading.textContent = "اكتب اسم المدينة والدولة أولًا.";
    return;
  }

  loading.textContent = "جاري تحميل مواقيت الصلاة...";
  container.textContent = "";

  try {
    const url = `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=5`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("تعذر الاتصال بالمصدر");
    }

    const result = await response.json();

    if (result.code !== 200) {
      throw new Error("لم يتم العثور على المدينة");
    }

    const timings = result.data.timings;
    currentPrayerTimings = timings;
    startNextPrayerCountdown();

    location.textContent = `${city} - ${country}`;

    const list = document.createElement("div");
    list.className = "prayer-times-list";

    Object.entries(prayerNames).forEach(([key, name]) => {
      const item = document.createElement("div");
      item.className = "prayer-time-item";

      const prayerName = document.createElement("span");
      prayerName.textContent = name;

      const prayerTime = document.createElement("strong");
      prayerTime.textContent = timings[key];

      item.append(prayerName, prayerTime);
      list.appendChild(item);
    });

    container.appendChild(list);
    loading.textContent = "تم تحميل المواقيت بنجاح";

    localStorage.setItem("prayerCity", city);
    localStorage.setItem("prayerCountry", country);
  } catch (error) {
    loading.textContent =
      "لم نتمكن من تحميل المواقيت. راجع اسم المدينة والدولة والإنترنت.";
  }
}

function openPrayer() {
  document.getElementById("prayerSection").hidden = false;

  document.getElementById("prayerSection").scrollIntoView({
    behavior: "smooth",
  });

  const city = localStorage.getItem("prayerCity");
  const country = localStorage.getItem("prayerCountry");

  if (city && country) {
    document.getElementById("cityInput").value = city;
    document.getElementById("countrySelect").value = country;
    loadPrayerTimes();
  }
}

function closePrayer() {
  document.getElementById("prayerSection").hidden = true;

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

let currentPrayerTimings = null;
async function enablePrayerNotifications() {
  if (!("Notification" in window)) {
    alert("المتصفح لا يدعم الإشعارات");
    return;
  }

  const permission = await Notification.requestPermission();

  if (permission === "granted") {
    alert("تم السماح بإشعارات الصلاة بنجاح 🕌");
  } else {
    alert("لم تسمح بالإشعارات");
  }
}

function openQibla() {
  document.getElementById("qiblaSection").hidden = false;

  document.getElementById("qiblaSection").scrollIntoView({
    behavior: "smooth",
  });
}

function closeQibla() {
  document.getElementById("qiblaSection").hidden = true;

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

function getQiblaDirection() {
  const loading = document.getElementById("qiblaLoading");
  const result = document.getElementById("qiblaResult");

  if (!navigator.geolocation) {
    loading.textContent = "متصفحك لا يدعم تحديد الموقع.";
    return;
  }

  loading.textContent = "جاري تحديد موقعك...";

  navigator.geolocation.getCurrentPosition(
    function (position) {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;

      // إحداثيات الكعبة المشرفة
      const kaabaLat = 21.4225;
      const kaabaLon = 39.8262;

      const toRad = (value) => (value * Math.PI) / 180;
      const toDeg = (value) => (value * 180) / Math.PI;

      const lat1 = toRad(latitude);
      const lat2 = toRad(kaabaLat);
      const deltaLon = toRad(kaabaLon - longitude);

      const y = Math.sin(deltaLon);
      const x =
        Math.cos(lat1) * Math.tan(lat2) - Math.sin(lat1) * Math.cos(deltaLon);

      let direction = (toDeg(Math.atan2(y, x)) + 360) % 360;

      document.getElementById("qiblaArrow").style.transform =
        `rotate(${direction}deg)`;

      result.textContent = `اتجاه القبلة: ${direction.toFixed(1)}° من الشمال`;

      loading.textContent = "تم تحديد اتجاه القبلة بنجاح 🕋";
    },

    function (error) {
      loading.textContent =
        "تعذر تحديد موقعك. اسمح للمتصفح بالوصول للموقع وحاول مجددًا.";
    },

    {
      enableHighAccuracy: true,
      timeout: 15000,
    },
  );
}

function openCalendar() {
  document.getElementById("calendarSection").hidden = false;

  document.getElementById("calendarSection").scrollIntoView({
    behavior: "smooth",
  });

  loadCalendar();
}

function closeCalendar() {
  document.getElementById("calendarSection").hidden = true;

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

async function loadCalendar() {
  const gregorian = document.getElementById("gregorianDate");
  const hijri = document.getElementById("hijriDate");
  const month = document.getElementById("hijriMonth");
  const events = document.getElementById("islamicEvents");

  hijri.textContent = "جاري تحميل التاريخ...";
  events.textContent = "";

  try {
    const today = new Date();
    const day = today.getDate();
    const monthNumber = today.getMonth() + 1;
    const year = today.getFullYear();

    const response = await fetch(
      `https://api.aladhan.com/v1/gToH/${day}-${monthNumber}-${year}`,
    );

    if (!response.ok) {
      throw new Error("فشل تحميل التاريخ");
    }

    const result = await response.json();
    const data = result.data;

    gregorian.textContent = today.toLocaleDateString("ar-EG", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    hijri.textContent = `${data.hijri.day} ${data.hijri.month.ar} ${data.hijri.year} هـ`;

    month.textContent = `الشهر الهجري: ${data.hijri.month.ar}`;

    const eventNames = data.hijri.holidays || [];

    events.textContent = eventNames.length
      ? "المناسبة: " + eventNames.join(" - ")
      : "لا توجد مناسبة مسجلة اليوم.";
  } catch (error) {
    hijri.textContent = "تعذر تحميل التاريخ الهجري";
    month.textContent = "تحقق من اتصال الإنترنت.";
  }
}

function openAudio() {
  document.getElementById("audioSection").hidden = false;
  document.getElementById("audioSection").scrollIntoView({
    behavior: "smooth",
  });
}

function closeAudio() {
  const audio = document.getElementById("quranAudio");
  audio.pause();
  audio.src = "";

  document.getElementById("audioSection").hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function playQuranAudio() {
  const surah = document.getElementById("audioSurah").value;
  const reader = document.getElementById("audioReader").value;
  const audio = document.getElementById("quranAudio");

  audio.src = `https://cdn.islamic.network/quran/audio-surah/128/${reader}/${surah}.mp3`;

  audio.play().catch(() => {
    alert("تعذر تشغيل التلاوة. تأكد من اتصال الإنترنت.");
  });
}

function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem("muslimFavorites")) || [];
  } catch {
    return [];
  }
}

function saveFavorite(title, text, type) {
  const favorites = getFavorites();

  const exists = favorites.some(
    (item) => item.title === title && item.text === text,
  );

  if (exists) {
    alert("هذا العنصر موجود بالفعل في المفضلة");
    return;
  }

  favorites.push({ title, text, type });
  localStorage.setItem("muslimFavorites", JSON.stringify(favorites));

  alert("تمت الإضافة إلى المفضلة ⭐");
}

function renderFavorites() {
  const list = document.getElementById("favoritesList");
  const favorites = getFavorites();

  list.innerHTML = "";

  if (favorites.length === 0) {
    list.textContent = "لا توجد عناصر محفوظة حتى الآن.";
    return;
  }

  favorites.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "zekr-card";

    const title = document.createElement("h3");
    title.textContent = item.title;

    const content = document.createElement("p");
    content.textContent = item.text;

    const removeButton = document.createElement("button");
    removeButton.textContent = "حذف من المفضلة";
    removeButton.onclick = () => {
      const updated = getFavorites();
      updated.splice(index, 1);
      localStorage.setItem("muslimFavorites", JSON.stringify(updated));
      renderFavorites();
    };

    card.append(title, content, removeButton);
    list.appendChild(card);
  });
}

function openFavorites() {
  document.getElementById("favoritesSection").hidden = false;
  document.getElementById("favoritesSection").scrollIntoView({
    behavior: "smooth",
  });
  renderFavorites();
}

function closeFavorites() {
  document.getElementById("favoritesSection").hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

let nextPrayerTimer = null;

function startNextPrayerCountdown() {
  if (!currentPrayerTimings) return;

  const prayers = [
    { key: "Fajr", name: "الفجر" },
    { key: "Dhuhr", name: "الظهر" },
    { key: "Asr", name: "العصر" },
    { key: "Maghrib", name: "المغرب" },
    { key: "Isha", name: "العشاء" },
  ];

  function updateCountdown() {
    const now = new Date();
    let nextPrayer = null;
    let nextDate = null;

    for (const prayer of prayers) {
      const time = currentPrayerTimings[prayer.key];

      if (!time) continue;

      const match = time.match(/\d{1,2}:\d{2}/);
      if (!match) continue;

      const [hours, minutes] = match[0].split(":").map(Number);

      const prayerDate = new Date(now);
      prayerDate.setHours(hours, minutes, 0, 0);

      if (prayerDate > now) {
        nextPrayer = prayer;
        nextDate = prayerDate;
        break;
      }
    }

    if (!nextPrayer) {
      const fajr = currentPrayerTimings.Fajr.match(/\d{1,2}:\d{2}/);
      if (!fajr) return;

      const [hours, minutes] = fajr[0].split(":").map(Number);

      nextDate = new Date(now);
      nextDate.setDate(nextDate.getDate() + 1);
      nextDate.setHours(hours, minutes, 0, 0);

      nextPrayer = prayers[0];
    }

    const difference = Math.max(0, nextDate - now);

    const h = Math.floor(difference / 3600000);
    const m = Math.floor((difference % 3600000) / 60000);
    const s = Math.floor((difference % 60000) / 1000);

    document.getElementById("nextPrayerName").textContent =
      "صلاة " + nextPrayer.name;

    document.getElementById("nextPrayerCountdown").textContent = [h, m, s]
      .map((value) => String(value).padStart(2, "0"))
      .join(":");
  }

  if (nextPrayerTimer) clearInterval(nextPrayerTimer);

  updateCountdown();
  nextPrayerTimer = setInterval(updateCountdown, 1000);
}

let prayerAlertTimer = null;
let lastPrayerAlert = "";

const nextPrayerAlertCheckbox = document.getElementById(
  "enableNextPrayerAlert",
);

const nextPrayerAlertStatus = document.getElementById("nextPrayerAlertStatus");

nextPrayerAlertCheckbox.addEventListener("change", async function () {
  if (this.checked) {
    if (!("Notification" in window)) {
      alert("المتصفح لا يدعم الإشعارات");
      this.checked = false;
      return;
    }

    const permission = await Notification.requestPermission();

    if (permission !== "granted") {
      alert("اسمح بالإشعارات من إعدادات المتصفح أولاً");
      this.checked = false;
      return;
    }

    nextPrayerAlertStatus.textContent = "تم تفعيل تنبيهات الصلاة 🔔";

    checkNextPrayerAlert();

    if (prayerAlertTimer) clearInterval(prayerAlertTimer);
    prayerAlertTimer = setInterval(checkNextPrayerAlert, 15000);
  } else {
    clearInterval(prayerAlertTimer);
    nextPrayerAlertStatus.textContent = "التنبيه غير مفعل";
  }
});

function checkNextPrayerAlert() {
  if (!currentPrayerTimings) return;
  if (!nextPrayerAlertCheckbox.checked) return;

  const prayers = [
    { key: "Fajr", name: "الفجر" },
    { key: "Dhuhr", name: "الظهر" },
    { key: "Asr", name: "العصر" },
    { key: "Maghrib", name: "المغرب" },
    { key: "Isha", name: "العشاء" },
  ];

  const now = new Date();

  for (const prayer of prayers) {
    const time = currentPrayerTimings[prayer.key];
    if (!time) continue;

    const match = time.match(/\d{1,2}:\d{2}/);
    if (!match) continue;

    const [hours, minutes] = match[0].split(":").map(Number);

    const prayerDate = new Date(now);
    prayerDate.setHours(hours, minutes, 0, 0);

    const remaining = prayerDate - now;
    const alertKey = prayer.key + "_" + prayerDate.toDateString();

    if (
      remaining > 0 &&
      remaining <= 10 * 60 * 1000 &&
      lastPrayerAlert !== alertKey
    ) {
      new Notification("اقترب موعد الصلاة 🕌", {
        body: "متبقي 10 دقائق أو أقل على صلاة " + prayer.name,
      });

      lastPrayerAlert = alertKey;
      break;
    }
  }
}
