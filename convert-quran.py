import json

with open("quran-uthmani-min.txt", "r", encoding="utf-8") as f:
    lines = f.read().splitlines()

quran = {}

for line in lines:
    if "|" not in line:
        continue

    surah, ayah, text = line.split("|", 2)

    surah = int(surah)
    ayah = int(ayah)

    quran.setdefault(str(surah), []).append({
        "number": ayah,
        "text": text
    })

with open("quran-data.js", "w", encoding="utf-8") as f:
    f.write("const quranData = ")
    json.dump(quran, f, ensure_ascii=False)
    f.write(";")

print("تم تجهيز القرآن الكريم بنجاح!")