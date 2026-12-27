import { createTranslator } from "@websites/core/i18n";

export { languages, type Lang } from "@websites/core/i18n";

export const ui = {
  de: {
    "nav.home": "Home",
    "nav.bio": "Bio",
    "nav.medien": "Medien",
    "nav.kontakt": "Kontakt",
    "nav.konzerte": "Konzerte",
    "nav.main": "Hauptnavigation",
    "nav.menu": "Menü",
    skip: "Zum Inhalt springen",
    "footer.legal": "Rechtliches",
    "footer.impressum": "Impressum",
    "footer.datenschutz": "Datenschutzerklärung",
    "footer.contact": "Kontakt",
    "footer.copyright": "© ex nihilo",
  },
  en: {
    "nav.home": "Home",
    "nav.bio": "Bio",
    "nav.medien": "Media",
    "nav.kontakt": "Contact",
    "nav.konzerte": "Concerts",
    "nav.main": "Main navigation",
    "nav.menu": "Menu",
    skip: "Skip to content",
    "footer.legal": "Legal",
    "footer.impressum": "Imprint (German)",
    "footer.datenschutz": "Privacy policy (German)",
    "footer.contact": "Contact",
    "footer.copyright": "© ex nihilo",
  },
} as const;

export type UiKey = keyof typeof ui.de;

export const useTranslations = createTranslator<UiKey>(ui);
