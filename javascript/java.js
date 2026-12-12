let currentLanguage = localStorage.getItem("currentLanguage") || "fa";

const urlParams = new URLSearchParams(window.location.search);
const selectedSurah = urlParams.get("surah");

var bar = document.querySelector('.bar');
var menu = document.querySelector('.menu');

if (bar && menu) {
   bar.addEventListener('click', function() {
    menu.classList.toggle('active');
});
}

function topbar(){
    var top = document.querySelector('.top');

    if (!top) {
        return;
    }

    var scroll = window.scrollY;

    if(scroll > 300){
        top.style.display = "block";
    }
    else{
        top.style.display = "none";
    }
}

window.addEventListener('scroll', topbar);
var iconmoon = document.querySelector('.icon-moon');

// بررسی حالت ذخیره‌شده
if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark");
}

if (iconmoon) {

    // تنظیم آیکون هنگام باز شدن صفحه
    if (document.body.classList.contains("dark")) {
        iconmoon.classList.remove("fa-moon");
        iconmoon.classList.add("fa-sun");
    }

    iconmoon.addEventListener("click", function() {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            localStorage.setItem("darkMode", "true");
            iconmoon.classList.remove("fa-moon");
            iconmoon.classList.add("fa-sun");
        }
        else {
            localStorage.setItem("darkMode", "false");
            iconmoon.classList.remove("fa-sun");
            iconmoon.classList.add("fa-moon");
        }

    });
}

const languagebtn = document.getElementById("languagebtn");
const languageMenu = document.getElementById("languageMenu");

if (languagebtn && languageMenu) {

    languagebtn.textContent = "فارسی";

    languagebtn.addEventListener("click", function(){
        languageMenu.classList.toggle("active");
    });

}

const translations = {
    fa: {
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
selectAyah: "انتخاب آیه",
selectedSurah: "سوره انتخاب‌شده",
        ayah:"انتخاب آیه",
        surah:"انتخاب سوره",
        prev:"صفحه قبلی",
        next:"صفحه بعدی",
        madina:" طراحی و توسعه توسط : مدینه محمدی",
        mahfoz:" © ۲۰۲۶ وب‌سایت قرآن کریم؛ تمامی حقوق محفوظ است.",
        ersal:"ارسال پیام",
        subjectwared:"موضوع پیام خود را بنویسید",
        emailwared:"ایمیل خود را وارد کنید",
        namewared:"نام خود را وارد کنید",
        payamecon:"پیام خود را برای ما بفرستید",
        mobile:"وب سایت قرآکریم ",
        websitecon:"وب سایت",
        dataemail:"ایمیل خود را اینجا وارد کنید",
        email:"ایمیل",
         aramsh:"کتاب هدایت، رحمت و آرامش",
        karim:"قرآنکریم ",
        website:" اگر درباره وب‌سایت قرآن کریم پرسشی دارید پیشنهاد یا نظری برای بهتر شدن آن دارید خوشحال می‌شویم با ما در میان بگذارید. دیدگاه‌های ارزشمند شما به ما کمک می‌کند تا خدمات بهتر و مفیدتری ارائه کنیم.",
        bama:"با ما در ارتباط باشید",
        khana:"خانه / تماس با ما",
        peshnehad:"ما مشتاق شنیدن دیدگاه‌ها و پیشنهادهای شما هستیم.",
        tamas:"تماس با ما",
        quranlogo:"درباره قرآنکریم ",
        book:"قرآنکریم کتاب مقدس است",
        paragraph:"قرآن کریم، کتاب مقدس مسلمانان و آخرین وحی الهی است که از سوی خداوند متعال بر پیامبر اسلام، حضرت محمد (ص)، نازل شده است. این کتاب آسمانی سرشار از هدایت، رحمت، نور و حکمت است و انسان‌ها را به راه راست، نیکی، عدالت، مهربانی و پرهیز از بدی دعوت می‌کند. قرآن کریم دارای ۱۱۴ سوره است و هر آیه آن پیام ارزشمندی برای زندگی انسان‌ها دارد. تلاوت و تدبر در آیات قرآن باعث آرامش قلب، تقویت ایمان و نزدیک‌تر شدن انسان به خداوند می‌شود. قرآن کریم نه‌تنها کتاب عبادت، بلکه راهنمای زندگی است و به ما می‌آموزد چگونه با دیگران رفتار کنیم و زندگی‌ای سرشار از محبت، صلح و اخلاق نیک داشته باشیم. ❤️",
        ThesoundoftheHolyQuran:"صوت قرآنکریم",
        searchsurah:"جستجوی سوره...",
        Numberofverses:"تعداد آیات",
        farsi: "فارسی",
        english:"انگلیسی",
        alafasy: "مشاری العفاسی",
        sudais: "عبدالرحمن السدیس",
        abdulbasit: "عبدالباسط عبدالصمد",
        listofsurahs : "فهرست سوره ها",
        title:"قرآن کریم",
        home: "خانه" ,
        search: "جستجو" ,
        translation: "ترجمه" ,
        tafsir: "تفسیر" ,
        audio: "صوت" 
    },
        ar: {
            audioDescription: "اختر القارئ الذي تفضله واستمع إلى تلاوة القرآن الكريم.",
selectSurahAyah: "اختيار السورة والآية",
selectSurah: "اختيار السورة",
selectAyah: "اختيار الآية",
selectedSurah: "السورة المختارة",
minshavi: "محمد صديق المنشاوي",
mahmood: "محمود خليل الحصري",
huzify: "علي الحذيفي",
            tafsitsadia:"تفسیر السعدی",
            sout:"صوت القرآن الكريم",
            tafsirmokhtasar:"تفسير مختصر",
            ayah:"اختيار الآية",
            surah:"اختيار سورة",
            next:"الصفحة التالية",
           prev:"الصفحة السابقة",
            madina:"Madina Muhammadi © 2026 تم تصميم وتطوير هذا الموقع بواسطة",
            translationcon:"الترجمة",
            english:"انجلیزی",
            farsi:"الفارسیه",
        
            emailwared:"أدخل بريدك الإلكتروني",
            namewared:"أدخل اسمك الكامل",
            mahfoz:"© موقع القرآن الكريم. جميع الحقوق محفوظة.",
            ersal:"   إرسال الرسالة",
            payamecon:"أرسل لنا رسالتك",
            mobile:"موقع القرآن الكريم",
            websitecon:"الموقع الإلكتروني",
            dataemail:"أدخل عنوان بريدك الإلكتروني هنا",
            email:"لبريد الإلكتروني",
         aramsh:"كتاب الهداية والرحمة والطمأنينة",
            karim:"القرآن الكريم",
         website:" إذا كانت لديكم أي أسئلة حول موقع القرآن الكريم، أو لديكم اقتراحات وأفكار لتطويره وتحسين خدماته، فيسعدنا أن تشاركونا آراءكم وملاحظاتكم.  فمساهماتكم القيّمة تساعدنا على تقديم  خدمات أفضل وأكثر فائدة للجميع.",
           bama:"تواصل معنا",
            khana:"الرئيسية / اتصل بنا",
            peshnehad:"يسعدنا الاستماع إلى آرائكم ومقترحاتكم.",
            tamas:"اتصل بنا",
            quranlogo:"عن القرآن الكريم",
            book:"القرآن الكريم هو الكتاب المقدس.",
            paragraph:"القرآن الكريم هو الكتاب المقدس للمسلمين، وهو آخر كتاب أنزله الله تعالى على نبيه محمد ﷺ. هذا الكتاب العظيم مليء بالهداية والرحمة والنور والحكمة، ويدعو الإنسان إلى طريق الحق والخير والعدل والمحبة والابتعاد عن الشر. يتكوّن القرآن الكريم من 114 سورة، وتحمل كل آية منه معاني عظيمة ورسائل قيّمة للإنسانية. إن تلاوة القرآن الكريم والتدبّر في آياته تمنح القلب الطمأنينة، وتقوّي الإيمان، وتقرّب الإنسان من الله تعالى. فالقرآن الكريم ليس كتاباً للعبادة فقط، بل هو أيضاً منهج متكامل للحياة، يعلّمنا كيف نتعامل مع الآخرين بالمحبة والاحترام والرحمة والأخلاق الحسنة، وكيف نعيش حياة مليئة بالسلام والخير.",
        ThesoundoftheHolyQuran:"صوت القرآن الكريم",
        searchsurah:"بحث سورة...",
                  Numberofverses:"عدد الآيات",
               farsi: "الفارسیه",
        english:"إنجليزي",
            alafasy: "مشاري العفاسي",
sudais: "عبدالرحمن السديس",
abdulbasit: "عبدالباسط عبدالصمد",
minshavi:"مشاری العفاسی",
mahmood:"محمود خلیل الحصری",
huzify:"علی الحذیفی",
         selectreciter: "اختيار القارئ",
        listofsurahs:"قائمة السور",
        title:"القرآنکریم",
        home:  "الرئيسية",
        search: "بحث" ,
      translation: "الترجمة",
       tafsir: "التفسير",
        audio: "الصوت"
       
    },
        en: {
            audioDescription: "Choose your favorite reciter and listen to the Holy Quran.",
selectSurahAyah: "Select Surah and Ayah",
selectSurah: "Select Surah",
selectAyah: "Select Ayah",
selectedSurah: "Selected Surah",
            sout:"The sound of the Holy Quran",

            tafsitsadia:"Tafsir sadia",
                tafsirmokhtasar:"Tafsir mokhtasar",
            ayah:"verse selection",
            surah:"Choosing a surah",
               next:"Next page",
           prev:"previous page",
            madina:"Designed & Developed by Madina Muhammadi © 2026",
            translationcon:"Translation",
            farsi:"Farsi",
            english:"English",
            subjectwared:"Enter your Subject",
            emailwared:"Enter your Email",
            namewared:"Enter your Name",
            email:"Email",
            mahfoz:"The Holy Quran Website. All Rights Reserved",
            ersal:" Send Message",
            payamecon:"Send Us a Message",
            mobile:"The Holy Quran Website",
            websitecon:"Our Website",
            dataemail:"A source of guidance and peace",
            aramsh:"A source of guidance and peace",
            karim:"Holy Quran",
            website:"If you have any questions, suggestions, or feedback about our Holy Quran website, feel free to contact us.Your opinions help us improve our services.",
            bama:"Get In Touch",
            khana:"Home / Contact Us",
            peshnehad:"We would love to hear from you",
            tamas:"Contact Us",
            quranlogo:"About the Holy Quran",
            book:"The Holy Quran is the Holy Book.",
            paragraph:"The Holy Quran is the sacred book of Muslims and the final revelation from Allah, sent to Prophet Muhammad (peace be upon him). This holy book is full of guidance, mercy, light, and wisdom. It teaches people to follow the right path, do good deeds, practice justice, show kindness, and avoid evil. The Holy Quran contains 114 Surahs, and every verse carries a valuable message for humanity. Reciting and reflecting on the verses of the Quran brings peace to the heart, strengthens faith, and brings people closer to Allah. The Quran is not only a book of worship but also a complete guide for life. It teaches us how to treat others with love, respect, kindness, and good manners, and how to live a peaceful and meaningful life. ❤️",
        ThesoundoftheHolyQuran:"The sound of the Holy Quran",
        searchsurah:"Surah Search...",
                  Numberofverses:"Number of verses",
               farsi: "Farsi",
        english:"English",
            alafasy: "Mishary Alafasy",
          sudais: "Abdulrahman Al-Sudais",
          abdulbasit: "Abdul Basit",
          minshavi:"Siddiq Al-Minshawi",
          mahmood:"Mahmoud Khalil Al-Hosari",
          huzify:"Ali Al-Hudhaifi",
         selectreciter: "Select Reciter",
         listofsurahs : "List of surahs",
        title:"The Holy Quran",
        home: "Home" ,
        search: "Search" ,
        translation: "Translation" ,
        tafsir: "Tafsir" ,
        audio: "Audio" 
    },

}

function applyLanguage(lang) {

    currentLanguage = lang;

    const surahSearch = document.getElementById("surahSearch");

if (surahSearch) {
    if (lang === "en") {
        surahSearch.dir = "ltr";
        surahSearch.style.textAlign = "left";
    } else {
        surahSearch.dir = "rtl";
        surahSearch.style.textAlign = "right";
    }
}
    document.querySelectorAll("[data-key]").forEach(function(element) {

        const key = element.getAttribute("data-key");

        if (translations[lang] && translations[lang][key]) {

            if (element.tagName === "INPUT") {
                element.placeholder = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }

        }

    });
document.documentElement.lang = lang;
document.documentElement.setAttribute("dir", "ltr");
document.body.setAttribute("dir", "ltr");



    if (surahName && surahSelect) {
        surahName.textContent = getSurahDisplayName(surahSelect.value || 1);
    }

    renderSurahList();

    localStorage.setItem("currentLanguage", lang);

    if (languagebtn) {
        languagebtn.textContent =
            lang === "fa" ? "فارسی" :
            lang === "en" ? "English" : "العربية";
    }
}
const languageoptions = document.querySelectorAll("[data-lang]");




languageoptions.forEach(function(option) {

    option.addEventListener("click", function() {

        const lang = option.dataset.lang;

        applyLanguage(lang);

        languageMenu.classList.remove("active");

    });

});

 
const surahSelect = document.getElementById("surahSelect");
var surahList = document.getElementById("surahList");
const loadSurah = document.getElementById("loadSurah");
const ayahs = document.getElementById("ayahs");
const surahName = document.getElementById("surahName");
const ayahcount = document.getElementById("ayahcount")
const translationBox = document.getElementById("translations")
const translationLanguage = document.getElementById("translationLanguage");

const translationContainer = document.querySelector(".translation-language");
const translationLabel = document.querySelector('label[for="translationLanguage"]');

if (translationContainer) {
    translationContainer.style.display = "none";
}

if (translationLabel) {
    translationLabel.style.display = "none";
}
const tafsirBook = document.getElementById("tafsirBook");
const tafsirContent = document.getElementById("tafsirContent");
const quranAudio = document.getElementById("quranAudio");
const reciterSelect = document.getElementById("reciterSelect");

let audioPlaylist = [];
let currentAudioIndex = 0;
let currentPage = 1;
let totalPages = 0;
let allAyahs = [];
let quranPages = [];


async function getMushafPage(page) {

    const pageText = String(page).padStart(3, "0");

    const response = await fetch(
        `https://raw.githubusercontent.com/zonetecde/mushaf-layout/refs/heads/main/mushaf/page-${pageText}.json`
    );

    if (!response.ok) {
        throw new Error("دریافت صفحه قرآن ناموفق بود");
    }

    return await response.json();
}

getMushafPage(1).then(function(data) {
    console.log(JSON.stringify(data, null, 2));
}).catch(function(error) {
    console.log(JSON.stringify(data, null, 2));
});
const prevPage = document.getElementById("prevPage");
const nextPage = document.getElementById("nextPage");
const pageNumber = document.getElementById("pageNumber");

if (prevPage) {
    prevPage.addEventListener("click", function() {
        if (currentPage > 1) {
            loadQuranPage(currentPage - 1);
        }
    });
}





if (nextPage) {
    nextPage.addEventListener("click", function() {
        if (currentPage < totalPages) {
            loadQuranPage(currentPage + 1);
        }
    });
}

async function loadQuranPage(page) {

totalPages = 604;

const mushafPage = await getMushafPage(page);

if (!mushafPage || !mushafPage.lines) {
    console.log("صفحه قرآن پیدا نشد!");
    return;
}
const firstTextLine = mushafPage.lines.find(function(line) {
    return line.type === "text";
});

if (!firstTextLine) {
    console.log("متن صفحه پیدا نشد!");
    return;
}

const currentSurahNumber = Number(
    firstTextLine.words[0].location.split(":")[0]
);


    surahSelect.value = currentSurahNumber;

surahName.textContent = getSurahDisplayName(currentSurahNumber);

const response = await fetch(
    `https://api.alquran.cloud/v1/surah/${currentSurahNumber}`
);

const surahData = await response.json();

ayahcount.textContent =
    currentLanguage === "en" ? "Number of Ayahs: " + surahData.data.numberOfAyahs :
    currentLanguage === "ar" ? "عدد الآيات: " + surahData.data.numberOfAyahs :
    "تعداد آیات: " + surahData.data.numberOfAyahs;
    ayahs.innerHTML = "";
    translationBox.innerHTML = "";

    translationBox.style.display = translationVisible ? "block" : "none";

    const translationEdition = translationLanguage.value === "fa"
    ? "fa.fooladvand"
    : "en.sahih";

    const translationResponse = await fetch(
    `https://api.alquran.cloud/v1/surah/${currentSurahNumber}/${translationEdition}`
);

const translationData = await translationResponse.json();

mushafPage.lines.forEach(function(line) {

    
    // عنوان سوره
    if (line.type === "surah-header") {

        const heading = document.createElement("div");
        heading.className = "mushaf-surah-header";
        heading.textContent = line.text;

        ayahs.appendChild(heading);
        return;
    }

    // بسم الله
    if (line.type === "basmala") {

        const basmala = document.createElement("div");
        basmala.className = "mushaf-basmala";
        basmala.textContent =
            "بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ";

        ayahs.appendChild(basmala);
        return;
    }

    // خط‌های آیات
    if (line.type === "text") {

        const row = document.createElement("div");
        row.className = "mushaf-line";
        row.dir = "rtl";

        line.words.forEach(function(wordData, index) {

            const parts = wordData.location.split(":");


            const surahNumber = Number(parts[0]);
            const ayahNumber = Number(parts[1]);

    const word = document.createElement("span");
word.className = "mushaf-word";

const wordParts = wordData.word.match(/^(.*?)(?:\s+([٠-٩]+))?$/);

word.textContent = wordParts[1];

if (wordParts[2]) {

const ayahNumber = document.createElement("span");
ayahNumber.className = "mushaf-ayah-number";

const numberText = document.createElement("span");
numberText.className = "mushaf-number-text";
numberText.textContent = wordParts[2];

ayahNumber.appendChild(numberText);
word.appendChild(ayahNumber);
}
            word.addEventListener("click", function() {
                playSurahAudio(surahNumber, ayahNumber);
            });

            row.appendChild(word);
            const isLastWord = wordParts[2] !== undefined;

if (isLastWord) {

    const translation = document.createElement("div");
    translation.className = "ayah-translation";
    translation.style.display = translationVisible ? "block" : "none";

    const translatedAyah = translationData.data.ayahs.find(function(item) {
        return item.numberInSurah === ayahNumber;
    });

    if (translatedAyah) {
        translation.textContent = translatedAyah.text;
        row.appendChild(translation);
    }
}

            if (index < line.words.length - 1) {
                row.appendChild(document.createTextNode(" "));
            }
        });

        ayahs.appendChild(row);
    }

});
currentPage = page;
pageNumber.textContent = `صفحه ${page} از ${totalPages}`;
}

const tafsirBooks = {
    fa: "https://api.quranpedia.net/books-contents/book-2011.json",
    en: "https://api.quranpedia.net/books-contents/book-27824.json"
}




const surahNames = {
    1: "سوره الفاتحه",
    2: "سوره البقره",
    3: "سوره آل عمران",
    4: "سوره النساء",
    5: "سوره المائده",
    6: "سوره الأنعام",
    7: "سوره الأعراف",
    8: "سوره الأنفال",
    9: "سوره التوبه",
    10: "سوره یونس",
    11: "سوره هود",
    12: "سوره یوسف",
    13: "سوره الرعد",
    14: "سوره ابراهیم",
    15: "سوره الحجر",
    16: "سوره النحل",
    17: "سوره الإسراء",
    18: "سوره الکهف",
    19: "سوره مریم",
    20: "سوره طه",
    21: "سوره الأنبیاء",
    22: "سوره الحج",
    23: "سوره المؤمنون",
    24: "سوره النور",
    25: "سوره الفرقان",
    26: "سوره الشعراء",
    27: "سوره النمل",
    28: "سوره القصص",
    29: "سوره العنکبوت",
    30: "سوره الروم",
    31: "سوره لقمان",
    32: "سوره السجده",
    33: "سوره الأحزاب",
    34: "سوره سبأ",
    35: "سوره فاطر",
    36: "سوره یس",
    37: "سوره الصافات",
    38: "سوره ص",
    39: "سوره الزمر",
    40: "سوره غافر",
    41: "سوره فصلت",
    42: "سوره الشوری",
    43: "سوره الزخرف",
    44: "سوره الدخان",
    45: "سوره الجاثیه",
    46: "سوره الأحقاف",
    47: "سوره محمد",
    48: "سوره الفتح",
    49: "سوره الحجرات",
    50: "سوره ق",
    51: "سوره الذاریات",
    52: "سوره الطور",
    53: "سوره النجم",
    54: "سوره القمر",
    55: "سوره الرحمن",
    56: "سوره الواقعه",
    57: "سوره الحدید",
    58: "سوره المجادله",
    59: "سوره الحشر",
    60: "سوره الممتحنه",
    61: "سوره الصف",
    62: "سوره الجمعه",
    63: "سوره المنافقون",
    64: "سوره التغابن",
    65: "سوره الطلاق",
    66: "سوره التحریم",
    67: "سوره الملک",
    68: "سوره القلم",
    69: "سوره الحاقه",
    70: "سوره المعارج",
    71: "سوره نوح",
    72: "سوره الجن",
    73: "سوره المزمل",
    74: "سوره المدثر",
    75: "سوره القیامه",
    76: "سوره الإنسان",
    77: "سوره المرسلات",
    78: "سوره النبأ",
    79: "سوره النازعات",
    80: "سوره عبس",
    81: "سوره التکویر",
    82: "سوره الانفطار",
    83: "سوره المطففین",
    84: "سوره الانشقاق",
    85: "سوره البروج",
    86: "سوره الطارق",
    87: "سوره الأعلی",
    88: "سوره الغاشیه",
    89: "سوره الفجر",
    90: "سوره البلد",
    91: "سوره الشمس",
    92: "سوره اللیل",
    93: "سوره الضحی",
    94: "سوره الشرح",
    95: "سوره التین",
    96: "سوره العلق",
    97: "سوره القدر",
    98: "سوره البینه",
    99: "سوره الزلزله",
    100: "سوره العادیات",
    101: "سوره القارعه",
    102: "سوره التکاثر",
    103: "سوره العصر",
    104: "سوره الهمزه",
    105: "سوره الفیل",
    106: "سوره قریش",
    107: "سوره الماعون",
    108: "سوره الکوثر",
    109: "سوره الکافرون",
    110: "سوره النصر",
    111: "سوره المسد",
    112: "سوره الإخلاص",
    113: "سوره الفلق",
    114: "سوره الناس"
};
const surahNamesEnglish = [
    "Al-Fatihah",
    "Al-Baqarah",
    "Aal-Imran",
    "An-Nisa",
    "Al-Ma'idah",
    "Al-An'am",
    "Al-A'raf",
    "Al-Anfal",
    "At-Tawbah",
    "Yunus",
    "Hud",
    "Yusuf",
    "Ar-Ra'd",
    "Ibrahim",
    "Al-Hijr",
    "An-Nahl",
    "Al-Isra",
    "Al-Kahf",
    "Maryam",
    "Ta-Ha",
    "Al-Anbiya",
    "Al-Hajj",
    "Al-Mu'minun",
    "An-Nur",
    "Al-Furqan",
    "Ash-Shu'ara",
    "An-Naml",
    "Al-Qasas",
    "Al-Ankabut",
    "Ar-Rum",
    "Luqman",
    "As-Sajdah",
    "Al-Ahzab",
    "Saba",
    "Fatir",
    "Ya-Sin",
    "As-Saffat",
    "Sad",
    "Az-Zumar",
    "Ghafir",
    "Fussilat",
    "Ash-Shura",
    "Az-Zukhruf",
    "Ad-Dukhan",
    "Al-Jathiyah",
    "Al-Ahqaf",
    "Muhammad",
    "Al-Fath",
    "Al-Hujurat",
    "Qaf",
    "Adh-Dhariyat",
    "At-Tur",
    "An-Najm",
    "Al-Qamar",
    "Ar-Rahman",
    "Al-Waqi'ah",
    "Al-Hadid",
    "Al-Mujadilah",
    "Al-Hashr",
    "Al-Mumtahanah",
    "As-Saff",
    "Al-Jumu'ah",
    "Al-Munafiqun",
    "At-Taghabun",
    "At-Talaq",
    "At-Tahrim",
    "Al-Mulk",
    "Al-Qalam",
    "Al-Haqqah",
    "Al-Ma'arij",
    "Nuh",
    "Al-Jinn",
    "Al-Muzzammil",
    "Al-Muddaththir",
    "Al-Qiyamah",
    "Al-Insan",
    "Al-Mursalat",
    "An-Naba",
    "An-Nazi'at",
    "Abasa",
    "At-Takwir",
    "Al-Infitar",
    "Al-Mutaffifin",
    "Al-Inshiqaq",
    "Al-Buruj",
    "At-Tariq",
    "Al-A'la",
    "Al-Ghashiyah",
    "Al-Fajr",
    "Al-Balad",
    "Ash-Shams",
    "Al-Layl",
    "Ad-Duha",
    "Ash-Sharh",
    "At-Tin",
    "Al-Alaq",
    "Al-Qadr",
    "Al-Bayyinah",
    "Az-Zalzalah",
    "Al-Adiyat",
    "Al-Qari'ah",
    "At-Takathur",
    "Al-Asr",
    "Al-Humazah",
    "Al-Fil",
    "Quraysh",
    "Al-Ma'un",
    "Al-Kawthar",
    "Al-Kafirun",
    "An-Nasr",
    "Al-Masad",
    "Al-Ikhlas",
    "Al-Falaq",
    "An-Nas"
];

async function getAyahs(surahNumber) {

        surahName.textContent = getSurahDisplayName(surahNumber);
    const response = await fetch(
        `https://api.alquran.cloud/v1/surah/${surahNumber}/editions/quran-uthmani,fa.fooladvand,en.sahih,ar.muyassar`
    );

    const result = await response.json();
    const arabicAyahs = result.data[0].ayahs;
    ayahs.innerHTML = "";
    arabicAyahs.forEach(function(ayah) {

    const p = document.createElement("p");

    const number = document.createElement("span");
    number.className = "ayah-number";
    number.textContent = ayah.numberInSurah;

    p.appendChild(number);
  p.appendChild(document.createTextNode(" " + ayah.text));

    ayahs.appendChild(p);
});
    const persianAyahs = result.data[1].ayahs;
    const englishAyahs = result.data[2].ayahs;
    function showTranslation(language) {

        translationBox.innerHTML = "";
       let selectedAyahs;

       if(language === "fa"){
        selectedAyahs = persianAyahs
       }
       else if(language === "en"){
        selectedAyahs = englishAyahs;
       }
    
        selectedAyahs.forEach(function(ayah) {

const p = document.createElement("p");

p.style.direction = "rtl";
p.style.textAlign = "right";

const number = document.createElement("span");
number.className = "ayah-number";
number.textContent = ayah.numberInSurah;

p.appendChild(number);
p.appendChild(document.createTextNode(" " + data.data.text));

translationBox.appendChild(p);

        });

    }

    showTranslation(translationLanguage.value);
    ayahcount.textContent = "تعداد آیات: " + arabicAyahs.length;
surahName.textContent = getSurahDisplayName(surahNumber);
}



function getSurahDisplayName(number) {

    if (currentLanguage === "en") {
        return surahNamesEnglish[number - 1];
    }

    return surahNames[number];
}

function renderSurahList() {
const selectedSurah = surahSelect
    ? (new URLSearchParams(window.location.search).get("surah") || surahSelect.value || "1")
    : "1";

    if (surahList) {
        surahList.innerHTML = "";
    }

    if (surahSelect) {
        surahSelect.innerHTML = "";
    }

    for (let number in surahNames) {

        if (surahSelect) {

            const option = document.createElement("option");

            option.value = number;
            option.textContent = number + ". " + getSurahDisplayName(number);

            surahSelect.appendChild(option);
        }

        if (surahList) {

            const button = document.createElement("button");

            button.className = "surah-item";

            button.innerHTML = `
                <span>${number}</span>
                <span>${getSurahDisplayName(number)}</span>
            `;

            button.addEventListener("click", function() {

                if (document.querySelector(".surah-page")) {

                    window.location.href = "../index.html?surah=" + number;

                } else {

                    selectSurah(number);

                }

            });

            surahList.appendChild(button);
        }
    }

    if (surahSelect) {
        surahSelect.value = selectedSurah;
    }
}
renderSurahList();
applyLanguage(currentLanguage);



const surahSearch = document.getElementById("surahSearch");

surahSearch.addEventListener("input", function() {

    const searchText = surahSearch.value.toLowerCase();

    const surahButtons = surahList.querySelectorAll(".surah-item");

    surahButtons.forEach(function(button) {

        const surahText = button.textContent.toLowerCase();

        if(surahText.includes(searchText)) {
            button.style.display = "flex";
        }
        else {
            button.style.display = "none";
        }

    });

});

if (translationLanguage) {
    translationLanguage.addEventListener("change", function() {
        loadQuranPage(currentPage);
    });
}


if (ayahs) {

    if (selectedSurah) {

        selectSurah(Number(selectedSurah)).then(function() {

            window.history.replaceState(
                null,
                "",
                window.location.pathname
            );

        });

    } else {

        loadQuranPage(1).then(function() {

            playSurahAudio(1);

        }).catch(function(error) {

            console.log("Quran loading error:", error);

        });

    }

}

async function getTafsir(language, surahNumber, ayahCount) {

    const tafsirBox = document.getElementById("tafsirContent");

    tafsirBox.innerHTML = "در حال دریافت تفسیر...";

    let bookId;

    if(language === "fa"){
        bookId = 2011;
    }
    else if(language === "en"){
        bookId = 27824;
    }
    else if(language === "ar"){
        bookId = 503;
    }

    tafsirBox.innerHTML = "";

    for(let ayahNumber = 1; ayahNumber <= ayahCount; ayahNumber++){

        try {
            const response = await fetch(
                `https://api.quranpedia.net/v1/ayah/${surahNumber}/${ayahNumber}/book/${bookId}`
            );

            const result = await response.json();

            result.content.forEach(function(item){

                const p = document.createElement("p");

                p.textContent = item.text;

                tafsirBox.appendChild(p);

            });

        } catch(error) {
            tafsirBox.textContent = "دریافت تفسیر با مشکل روبه‌رو شد.";
            console.log(error);
            break;
        }
    }
}


if (tafsirBook) {
    tafsirBook.addEventListener("change", function() {
        loadQuranPage(currentPage);
    });
}


async function playSurahAudio(surahNumber, ayahNumber = 1) {

    
  if (!reciterSelect || !quranAudio) {
        return;
    }
    const reciter = reciterSelect.value;

    quranAudio.pause();

    audioPlaylist = [];
    currentAudioIndex = 0;

    try {

        const response = await fetch(
            `https://api.alquran.cloud/v1/surah/${surahNumber}/${reciter}`
        );

        if (!response.ok) {
            throw new Error("Audio API request failed");
        }

        const result = await response.json();

        if (result.code !== 200 || !result.data.ayahs) {
            throw new Error("Audio edition is not available");
        }

        audioPlaylist = result.data.ayahs
            .map(ayah => ayah.audio)
            .filter(audio => audio);

        if (audioPlaylist.length === 0) {
            throw new Error("No audio files found");
        }


        currentAudioIndex = ayahNumber - 1;

        if (currentAudioIndex >= audioPlaylist.length) {
            currentAudioIndex = 0;
        }

       
        quranAudio.src = audioPlaylist[currentAudioIndex];
        quranAudio.load();

        console.log("Starting Ayah:", ayahNumber);

    } catch (error) {

        console.log("Audio Error:", error);

    }
}
if (reciterSelect) {
    reciterSelect.addEventListener("change", function() {
        playSurahAudio(surahSelect.value);
    });
}



const playBtn = document.getElementById("playBtn")
const prevAudio = document.getElementById("prevAudio");
const nextAudio = document.getElementById("nextAudio");
const progress = document.getElementById("progress")
const currentTime = document.getElementById("currentTime")
const duration = document.getElementById("duration")
const volume = document.getElementById("volume")



if (playBtn && quranAudio) {

    playBtn.addEventListener("click", async function() {

        if (audioPlaylist.length === 0) {
            console.log("Audio playlist is empty!");
            return;
        }

        if (quranAudio.paused) {
            try {
                await quranAudio.play();
                playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
            } catch(error) {
                console.log("Audio Error:", error);
            }
        }
        else {
            quranAudio.pause();
            playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        }

    });

}

// رفتن به آیه قبلی
if (prevAudio) {
    prevAudio.addEventListener("click", function() {

        if (audioPlaylist.length === 0) return;

        currentAudioIndex--;

        if (currentAudioIndex < 0) {
            currentAudioIndex = audioPlaylist.length - 1;
        }

        quranAudio.src = audioPlaylist[currentAudioIndex];
        quranAudio.load();

        quranAudio.play().then(function() {
            playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        });
    });
}

// رفتن به آیه بعدی
if (nextAudio) {
    nextAudio.addEventListener("click", function() {

        if (audioPlaylist.length === 0) return;

        currentAudioIndex++;

        if (currentAudioIndex >= audioPlaylist.length) {
            currentAudioIndex = 0;
        }

        quranAudio.src = audioPlaylist[currentAudioIndex];
        quranAudio.load();

        quranAudio.play().then(function() {
            playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        });
    });
}

function formatTime(time){
    let minutes = Math.floor(time / 60);
    let seconds = Math.floor(time % 60);

    return String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");

}



if (quranAudio && currentTime && progress) {

    quranAudio.addEventListener("timeupdate", function() {

        currentTime.textContent = formatTime(quranAudio.currentTime);

        progress.max = quranAudio.duration || 0;
        progress.value = quranAudio.currentTime;

    });

    progress.addEventListener("input", function() {
        quranAudio.currentTime = progress.value;
    });

}

if (volume && quranAudio) {

    volume.addEventListener("input", function() {
        quranAudio.volume = volume.value;
    });

}

if (quranAudio) {

    quranAudio.addEventListener("ended", function() {

        if (currentAudioIndex < audioPlaylist.length - 1) {

            currentAudioIndex++;

            quranAudio.src = audioPlaylist[currentAudioIndex];

            quranAudio.load();

            quranAudio.play().catch(error => {
                console.log("Next Ayah Error:", error);
            });

        } else {

            currentAudioIndex = 0;

            quranAudio.src = audioPlaylist[0];

            quranAudio.load();

            playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';

        }

    });

}

async function selectSurah(surahNumber) {

    surahSelect.value = surahNumber;

    try {

        const response = await fetch(
            `https://api.alquran.cloud/v1/surah/${surahNumber}`
        );

        const result = await response.json();

        const firstAyahPage = result.data.ayahs[0].page;

        await loadQuranPage(firstAyahPage);

        playSurahAudio(surahNumber);

    } catch (error) {

  console.log("Surah Error:", error);

    }
}

let translationVisible = false;

const showTranslation = document.getElementById("showTranslation");

if (showTranslation) {
    showTranslation.addEventListener("click", function(event) {
        event.preventDefault();

        translationVisible = !translationVisible;
translationContainer.style.display =
    translationVisible ? "" : "none";

        const translations = document.querySelectorAll(".ayah-translation");

       translations.forEach(function(translation) {
    translation.style.display = translationVisible ? "block" : "none";
});

translationBox.style.display = translationVisible ? "block" : "none";
    });
}
const surahMenuLink = document.getElementById("surahMenuLink");

if (surahMenuLink) {

    surahMenuLink.addEventListener("click", function(event) {

        if (window.innerWidth > 768) {

            event.preventDefault();

            document.querySelector(".surah-selector").scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }

    });

}
const desktopMenuLinks = [
    {
        id: "tafsirMenuLink",
        section: "tafsirSection"
    },
    {
        id: "aboutMenuLink",
        section: "aboutSection"
    },
    {
        id: "contactMenuLink",
        section: "contactSection"
    }
];

desktopMenuLinks.forEach(function(item) {
    const link = document.getElementById(item.id);

    if (link) {
        link.addEventListener("click", function(event) {
            if (window.innerWidth > 768) {
                event.preventDefault();

                const target = document.getElementById(item.section);

                if (target) {
                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }
            }
        });
    }
});