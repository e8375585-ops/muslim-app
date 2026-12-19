const AUDIO_CACHE = "muslim-audio-v1";

function getAudioUrl(surah) {
  const number = String(surah).padStart(3, "0");
  return `./audio/${number}000.opus`;
}

async function downloadQuranAudio() {
  const surah = document.getElementById("audioSurah")?.value;
  const status = document.getElementById("audioDownloadStatus");

  if (!surah) return;

  try {
    status.textContent = "جاري تنزيل السورة...";

    const url = new URL(getAudioUrl(surah), document.baseURI);
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("فشل تحميل الملف");
    }

    const cache = await caches.open(AUDIO_CACHE);
    await cache.put(url.href, response.clone());

    status.textContent = "تم تنزيل السورة وحفظها للاستماع بدون إنترنت ✅";
  } catch (error) {
    status.textContent =
      "تعذر التنزيل. تأكد من وجود ملف الصوت والاتصال بالإنترنت.";
    console.error(error);
  }
}

async function playQuranAudio() {
  const surah = document.getElementById("audioSurah")?.value;
  const audio = document.getElementById("quranAudio");
  const status = document.getElementById("audioDownloadStatus");

  if (!surah || !audio) return;

  try {
    status.textContent = "جاري تجهيز التلاوة...";

    audio.pause();

    if (window.currentAudioUrl) {
      URL.revokeObjectURL(window.currentAudioUrl);
      window.currentAudioUrl = null;
    }

    const url = new URL(getAudioUrl(surah), document.baseURI);
    const cache = await caches.open(AUDIO_CACHE);

    let response = await cache.match(url.href);

    if (!response) {
      status.textContent = "جاري تحميل التلاوة من الإنترنت...";

      response = await fetch(url);

      if (!response.ok) {
        throw new Error("ملف الصوت غير موجود");
      }
    } else {
      status.textContent = "تشغيل النسخة المحفوظة 🎧";
    }

    const blob = await response.blob();

    window.currentAudioUrl = URL.createObjectURL(blob);
    audio.src = window.currentAudioUrl;

    await audio.play();

    status.textContent = "التلاوة تعمل الآن 🎧";
  } catch (error) {
    status.textContent = "تعذر التشغيل. تأكد من الاتصال أو تنزيل السورة.";
    console.error(error);
  }
}

async function deleteQuranAudio() {
  const surah = document.getElementById("audioSurah")?.value;
  const status = document.getElementById("audioDownloadStatus");

  if (!surah) return;

  const url = new URL(getAudioUrl(surah), document.baseURI);
  const cache = await caches.open(AUDIO_CACHE);
  const deleted = await cache.delete(url.href);

  status.textContent = deleted
    ? "تم حذف السورة من التنزيلات."
    : "السورة غير محفوظة على الجهاز.";
}

window.playQuranAudio = playQuranAudio;
window.downloadQuranAudio = downloadQuranAudio;
window.deleteQuranAudio = deleteQuranAudio;
