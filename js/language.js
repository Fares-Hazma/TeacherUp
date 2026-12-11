
const translations = {
    en: {
        home: "Home",
        findTeachers: "Find Teachers",
        about: "About",
        login: "Login",
        joinNow: "Join Now",
        heroTitle: "Find Your Perfect Teacher",
        heroSubtitle: "Learn from the best teachers and achieve your educational goals.",
        searchPlaceholder: "Search by subject, teacher or grade...",
        searchButton: "Search",
        browseSubjects: "Browse Subjects",
        featuredTeachers: "Featured Teachers",
        howItWorks: "How It Works",
        becomeTeacher: "Become a Teacher",
        whyTeacherUp: "Why TeacherUp?",
        getStarted: "Get Started",
        footerText: "Connecting students with the right teachers.",
        viewAll: "View All",
        explore: "Explore",
        mathematics: "Mathematics",
        physics: "Physics",
        chemistry: "Chemistry",
        biology: "Biology",
        arabic: "Arabic",
        english: "English"
    },

    ar: {
        home: "الرئيسية",
        findTeachers: "ابحث عن مدرس",
        about: "عن المنصة",
        login: "تسجيل الدخول",
        joinNow: "انضم الآن",
        heroTitle: "ابحث عن المدرس المناسب لك",
        heroSubtitle: "تعلم مع أفضل المدرسين وحقق أهدافك التعليمية.",
        searchPlaceholder: "ابحث بالمادة أو المدرس أو الصف...",
        searchButton: "بحث",
        browseSubjects: "تصفح المواد",
        featuredTeachers: "مدرسون مميزون",
        howItWorks: "كيف تعمل المنصة",
        becomeTeacher: "كن مدرسًا",
        whyTeacherUp: "لماذا TeacherUp؟",
        getStarted: "ابدأ الآن",
        footerText: "نربط الطلاب بالمدرسين المناسبين.",
        viewAll: "عرض الكل",
        explore: "استكشف",
        mathematics: "رياضيات",
        physics: "فيزياء",
        chemistry: "كيمياء",
        biology: "أحياء",
        arabic: "لغة عربية",
        english: "لغة إنجليزية"
    }
};

function setLanguage(lang) {
    const selectedLanguage = translations[lang];

    if (!selectedLanguage) return;

    $('html').attr('lang', lang);
    $('html').attr('dir', lang === 'ar' ? 'rtl' : 'ltr');

    $('body').attr('dir', lang === 'ar' ? 'rtl' : 'ltr');

    $('[data-translate]').each(function () {
        const key = $(this).attr('data-translate');

        if (selectedLanguage[key]) {
            $(this).text(selectedLanguage[key]);
        }
    });

    $('[data-translate-placeholder]').each(function () {
        const key = $(this).attr('data-translate-placeholder');

        if (selectedLanguage[key]) {
            $(this).attr('placeholder', selectedLanguage[key]);
        }
    });

    localStorage.setItem('teacherUpLanguage', lang);

    $('.language-switch').text(lang === 'ar' ? 'EN' : 'AR');
}

$(document).ready(function () {
    const savedLanguage = localStorage.getItem('teacherUpLanguage') || 'en';

    setLanguage(savedLanguage);

    $(document).on('click', '.language-switch', function () {
        const currentLanguage = $('html').attr('lang');

        setLanguage(currentLanguage === 'en' ? 'ar' : 'en');
    });
});
