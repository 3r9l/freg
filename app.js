const I18N = {
  ar: {
    dir: "rtl",
    navHome: "الرئيسية",
    navPrograms: "البرامج",
    navContact: "تواصل معنا",
    title: "مرحباً بكم في مؤسستنا التعليمية",
    subtitle: "منصة مدرسية ثلاثية اللغات تعرض الأخبار، البرامج الدراسية، والحياة المدرسية.",
    card1Title: "التعليم والتكوين",
    card1Body: "مسارات دراسية واضحة ومواكبة مستمرة للتلاميذ في مختلف المستويات.",
    card2Title: "الإدارة والتواصل",
    card2Body: "استقبال الاستفسارات والمواعيد الإدارية طوال أيام العمل الرسمية.",
    footer: "جميع الحقوق محفوظة — GitHub Pages"
  },
  fr: {
    dir: "ltr",
    navHome: "Accueil",
    navPrograms: "Programmes",
    navContact: "Contact",
    title: "Bienvenue dans notre établissement scolaire",
    subtitle: "Plateforme éducative trilingue dédiée aux actualités, programmes et vie scolaire.",
    card1Title: "Enseignement & Formation",
    card1Body: "Parcours structurés et accompagnement continu des élèves à tous les niveaux.",
    card2Title: "Administration & Contact",
    card2Body: "Accueil des demandes et rendez-vous administratifs aux horaires ouvrables.",
    footer: "Tous droits réservés — GitHub Pages"
  },
  en: {
    dir: "ltr",
    navHome: "Home",
    navPrograms: "Programs",
    navContact: "Contact",
    title: "Welcome to Our School",
    subtitle: "Trilingual school portal for announcements, academic programs, and campus life.",
    card1Title: "Academics & Training",
    card1Body: "Clear study tracks and ongoing support for students across grade levels.",
    card2Title: "Admissions & Contact",
    card2Body: "Office inquiries and appointments handled during regular business hours.",
    footer: "All rights reserved — GitHub Pages"
  }
};

function ensureAssets() {
  const schoolImg = document.querySelector('img[data-asset="school"]');
  const moroccoImg = document.querySelector('img[data-asset="morocco"]');

  if (schoolImg && !schoolImg.getAttribute("src")) {
    schoolImg.src = "./akhawi.png";
  }
  if (moroccoImg && !moroccoImg.getAttribute("src")) {
    moroccoImg.src = "./ppp.jpg";
  }
}

function setLanguage(lang) {
  const dict = I18N[lang] || I18N.ar;
  document.documentElement.lang = lang;
  document.documentElement.dir = dict.dir;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  ensureAssets();
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });
  setLanguage("ar");
});
