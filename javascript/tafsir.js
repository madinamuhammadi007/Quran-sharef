(function() {

    let currentLanguage =
        localStorage.getItem("currentLanguage") || "fa";

    document.documentElement.lang = currentLanguage;
document.documentElement.dir =
    currentLanguage === "en" ? "ltr" : "rtl";

const tafsirTitle = document.querySelector(".tafsir-logo h3");

if (tafsirTitle) {
    tafsirTitle.textContent =
        currentLanguage === "en" ? "Tafsir" :
        currentLanguage === "ar" ? "التفسير" :
        "تفسیر";
}
    localStorage.getItem("currentLanguage") || "fa";
const tafsirBook = document.getElementById("tafsirBook");
const tafsirContent = document.getElementById("tafsirContent");

const tafsirSurah = document.getElementById("tafsirSurah");
const tafsirAyah = document.getElementById("tafsirAyah");

async function loadSurahs() {

    const response = await fetch(
        "https://api.alquran.cloud/v1/surah"
    );

    const result = await response.json();

    tafsirSurah.innerHTML = "";

    const defaultOption = document.createElement("option");
    defaultOption.value = "";

    defaultOption.textContent =
        currentLanguage === "en" ? "Select Surah" :
        currentLanguage === "ar" ? "اختر السورة" :
        "انتخاب سوره";

    tafsirSurah.appendChild(defaultOption);

    for (let surah of result.data) {

        const option = document.createElement("option");

        option.value = surah.number;

        option.textContent =
            currentLanguage === "en" ? surah.englishName :
            currentLanguage === "ar" ? surah.name :
            surah.name;

        tafsirSurah.appendChild(option);
    }
}

async function startTafsir() {
await loadSurahs();

const bookNames = {
    fa: [
        "تفسیر مختصر",
        "تفسیر السعدی",
        "تفسیر ابن کثیر",
        "تفسیر الجلالین"
    ],
    en: [
        "Tafsir Al-Mukhtasar",
        "Tafsir As-Sa'di",
        "Tafsir Ibn Kathir",
        "Tafsir Al-Jalalayn"
    ],
    ar: [
        "التفسير المختصر",
        "تفسير السعدي",
        "تفسير ابن كثير",
        "تفسير الجلالين"
    ]
};

Array.from(tafsirBook.options).forEach(function(option, index) {
    option.textContent = bookNames[currentLanguage][index];
});

tafsirSurah.value = "1";
tafsirSurah.dispatchEvent(new Event("change"));

}

startTafsir();
tafsirSurah.addEventListener("change", async function() {

    tafsirAyah.innerHTML = "";

const defaultOption = document.createElement("option");
defaultOption.value = "";

defaultOption.textContent =
    currentLanguage === "en" ? "Select Ayah" :
    currentLanguage === "ar" ? "اختر الآية" :
    "انتخاب آیه";

tafsirAyah.appendChild(defaultOption);

    const surahNumber = tafsirSurah.value;

    const response = await fetch(
        `https://api.alquran.cloud/v1/surah/${surahNumber}`
    );

    const result = await response.json();

    for (let i = 1; i <= result.data.numberOfAyahs; i++) {

        const option = document.createElement("option");

        option.value = i;
   option.textContent =
    currentLanguage === "en" ? "Ayah " + i :
    currentLanguage === "ar" ? "الآية " + i :
    "آیه " + i;

        tafsirAyah.appendChild(option);
    }
showTafsir();
});
async function showTafsir() {

    const surahNumber = tafsirSurah.value;
    const ayahNumber = tafsirAyah.value;
    const tafsirName = tafsirBook.value;

    if (surahNumber === "") {
        return;
    }

    tafsirContent.innerHTML = "در حال دریافت تفسیر...";

    const response = await fetch(
        `https://api.alquran.cloud/v1/surah/${surahNumber}`
    );

    const result = await response.json();

    const totalAyahs = result.data.numberOfAyahs;

    tafsirContent.innerHTML = "";

    const start = ayahNumber === "" ? 1 : Number(ayahNumber);
    const end = ayahNumber === "" ? totalAyahs : Number(ayahNumber);

    for (let i = start; i <= end; i++) {

        const response = await fetch(
            `https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@v1.2.3/tafsir/${tafsirName}/${surahNumber}/${i}.json`
        );

        if (!response.ok) {
            continue;
        }

        const data = await response.json();

        const p = document.createElement("p");

        const number = document.createElement("span");
        number.className = "ayah-number";
        number.textContent = i;
        if (tafsirName.startsWith("en")) {
    p.style.direction = "ltr";
    p.style.textAlign = "left";
} else {
    p.style.direction = "rtl";
    p.style.textAlign = "right";
}

        p.appendChild(number);
        p.appendChild(document.createTextNode(" " + data.text));

        tafsirContent.appendChild(p);
    }
}


tafsirAyah.addEventListener("change", showTafsir);

tafsirBook.addEventListener("change", showTafsir);

})();