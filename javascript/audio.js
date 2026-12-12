let audioLanguage = localStorage.getItem("currentLanguage") || "fa";
const audioTranslations = {
    fa: {
        ayah: "آیه",
        selectedSurah: "سوره انتخاب‌شده",
        sout: "صوت قرآن کریم",
        audioDescription: "قاری موردنظر خود را انتخاب کنید و به تلاوت قرآن گوش دهید.",
        selectreciter: "انتخاب قاری",
        alafasy: "مشاری العفاسی",
        abdulbasit: "عبدالباسط عبدالصمد",
        sudais: "عبدالرحمن السدیس",
        minshavi: "محمد صدیق منشاوی",
        mahmood: "محمود خلیل الحصری",
        huzify: "علی الحذیفی",
        selectSurahAyah: "انتخاب سوره و آیه",
        selectSurah: "انتخاب سوره",
        selectAyah: "انتخاب آیه"
    },

    ar: {
        ayah: "الآية",
        selectedSurah: "السورة المختارة",
        sout: "صوت القرآن الكريم",
        audioDescription: "اختر القارئ الذي تفضله واستمع إلى تلاوة القرآن الكريم.",
        selectreciter: "اختيار القارئ",
        alafasy: "مشاري العفاسي",
        abdulbasit: "عبد الباسط عبد الصمد",
        sudais: "عبد الرحمن السديس",
        minshavi: "محمد صديق المنشاوي",
        mahmood: "محمود خليل الحصري",
        huzify: "علي الحذيفي",
        selectSurahAyah: "اختيار السورة والآية",
        selectSurah: "اختيار السورة",
        selectAyah: "اختيار الآية"
    },

    en: {
        ayah: "Ayah",
        selectedSurah: "Selected Surah",
        sout: "Holy Quran Audio",
        audioDescription: "Choose your favorite reciter and listen to the Holy Quran.",
        selectreciter: "Choose a Reciter",
        alafasy: "Mishary Alafasy",
        abdulbasit: "Abdul Basit Abdul Samad",
        sudais: "Abdulrahman Al-Sudais",
        minshavi: "Mohamed Siddiq Al-Minshawi",
        mahmood: "Mahmoud Khalil Al-Husary",
        huzify: "Ali Al-Hudhaify",
        selectSurahAyah: "Select Surah and Ayah",
        selectSurah: "Select Surah",
        selectAyah: "Select Ayah"
    }
};

function translateAudio(key) {
    return audioTranslations[audioLanguage][key];
}
const audioSurah = document.getElementById("audioSurah");
const audioAyah = document.getElementById("audioAyah");
const quranAudio = document.getElementById("quranAudio");

const playBtn = document.getElementById("playBtn");
const prevAudio = document.getElementById("prevAudio");
const nextAudio = document.getElementById("nextAudio");

const progress = document.getElementById("progress");
const currentTimeText = document.getElementById("currentTime");
const durationText = document.getElementById("duration");

const audioSurahName = document.getElementById("audioSurahName");
const reciterCards = document.querySelectorAll(".reciter-card");

let selectedReciter = "ar.alafasy";
let currentAyahs = [];
let currentAyahIndex = 0;


// نمایش فهرست سوره‌ها
async function loadAudioSurahs() {

    try {

        const response = await fetch(
            "https://api.alquran.cloud/v1/surah"
        );

        const result = await response.json();

        audioSurah.innerHTML = "";

        result.data.forEach(function(surah) {

            const option = document.createElement("option");

            option.value = surah.number;
if (audioLanguage === "fa") {
    option.textContent =
        surah.number + " - " + surah.name;
}
else if (audioLanguage === "ar") {
    option.textContent =
        surah.number + " - " + surah.name;
}
else {
    option.textContent =
        surah.number + " - " + surah.englishName;
}
            

            audioSurah.appendChild(option);

        });

        await loadSelectedSurah();

    } catch(error) {

        console.log("Surah Error:", error);

    }

}


// دریافت آیات سوره انتخاب‌شده
async function loadSelectedSurah() {

    const surahNumber = audioSurah.value;

    if (!surahNumber) return;

    try {

        const response = await fetch(
            `https://api.alquran.cloud/v1/surah/${surahNumber}/${selectedReciter}`
        );

        const result = await response.json();

        currentAyahs = result.data.ayahs;

        if (audioLanguage === "fa") {
    audioSurahName.textContent = result.data.name;
}
else if (audioLanguage === "ar") {
    audioSurahName.textContent = result.data.name;
}
else {
    audioSurahName.textContent = result.data.englishName;
}

        audioAyah.innerHTML = "";

        currentAyahs.forEach(function(ayah, index) {

            const option = document.createElement("option");

            option.value = index;

option.textContent =
    translateAudio("ayah") + " " + ayah.numberInSurah;
            audioAyah.appendChild(option);

        });

        currentAyahIndex = 0;

        audioAyah.value = 0;

        loadSelectedAyah();

    } catch(error) {

        console.log("Ayah Error:", error);

    }

}


// پخش آیه انتخاب‌شده
function loadSelectedAyah() {

    if (currentAyahs.length === 0) return;

    currentAyahIndex = Number(audioAyah.value);

    const selectedAyah = currentAyahs[currentAyahIndex];

    quranAudio.src = selectedAyah.audio;

    quranAudio.load();

    currentTimeText.textContent = "00:00";
    durationText.textContent = "00:00";
    progress.value = 0;

    playBtn.innerHTML =
        '<i class="fa-solid fa-play"></i>';

}


// انتخاب سوره
audioSurah.addEventListener("change", function() {

    loadSelectedSurah();

});


// انتخاب آیه
audioAyah.addEventListener("change", function() {

    loadSelectedAyah();

});


// انتخاب قاری از روی کارت
reciterCards.forEach(function(card) {

    card.addEventListener("click", function() {

        reciterCards.forEach(function(item) {
            item.classList.remove("active");
        });

        card.classList.add("active");

        selectedReciter = card.dataset.reciter;

        loadSelectedSurah();

    });

});


// پخش و توقف
playBtn.addEventListener("click", function() {

    if (!quranAudio.src) return;

    if (quranAudio.paused) {

        quranAudio.play();

        playBtn.innerHTML =
            '<i class="fa-solid fa-pause"></i>';

    } else {

        quranAudio.pause();

        playBtn.innerHTML =
            '<i class="fa-solid fa-play"></i>';

    }

});


// آیه قبلی
prevAudio.addEventListener("click", function() {

    if (currentAyahIndex > 0) {

        currentAyahIndex--;

        audioAyah.value = currentAyahIndex;

        loadSelectedAyah();

    }

});


// آیه بعدی
nextAudio.addEventListener("click", function() {

    if (currentAyahIndex < currentAyahs.length - 1) {

        currentAyahIndex++;

        audioAyah.value = currentAyahIndex;

        loadSelectedAyah();

    }

});


// زمان صوت
function formatTime(seconds) {

    if (!Number.isFinite(seconds)) return "00:00";

    const minutes = Math.floor(seconds / 60);

    const secs = Math.floor(seconds % 60);

    return String(minutes).padStart(2, "0") +
        ":" +
        String(secs).padStart(2, "0");

}


quranAudio.addEventListener("loadedmetadata", function() {

    durationText.textContent =
        formatTime(quranAudio.duration);

    progress.max = quranAudio.duration;

});


quranAudio.addEventListener("timeupdate", function() {

    progress.value = quranAudio.currentTime;

    currentTimeText.textContent =
        formatTime(quranAudio.currentTime);

});


progress.addEventListener("input", function() {

    quranAudio.currentTime = progress.value;

});


// وقتی آیه تمام شد
quranAudio.addEventListener("ended", function() {

    if (currentAyahIndex < currentAyahs.length - 1) {

        currentAyahIndex++;

        audioAyah.value = currentAyahIndex;

        loadSelectedAyah();

        quranAudio.play();

        playBtn.innerHTML =
            '<i class="fa-solid fa-pause"></i>';

    } else {

        playBtn.innerHTML =
            '<i class="fa-solid fa-play"></i>';

    }

});


// شروع برنامه
reciterCards[0].classList.add("active");

loadAudioSurahs();

const volume = document.getElementById("volume");

volume.addEventListener("input", function() {
    quranAudio.volume = volume.value;
});

quranAudio.volume = 0.7;

// تغییر زبان صفحه صوت
const languageBtn = document.getElementById("languagebtn");
const languageMenu = document.getElementById("languageMenu");

const languageOptions = document.querySelectorAll("[data-lang]");

function applyAudioLanguage() {

    languageBtn.textContent =
        audioLanguage === "fa" ? "فارسی" :
        audioLanguage === "ar" ? "العربية" : "English";

    document.querySelectorAll("[data-key]").forEach(function(element) {

        const key = element.dataset.key;

        if (audioTranslations[audioLanguage][key]) {
            element.textContent = translateAudio(key);
        }

    });

}

applyAudioLanguage();

languageOptions.forEach(function(button) {

    button.addEventListener("click", function() {

        audioLanguage = button.dataset.lang;

        localStorage.setItem("currentLanguage", audioLanguage);

        languageMenu.classList.remove("active");

        applyAudioLanguage();

        loadAudioSurahs();

    });

});

languageBtn.addEventListener("click", function() {
    languageMenu.classList.toggle("active");
});