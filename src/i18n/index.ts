import { I18n } from 'i18n-js';
import en from './locales/en.json';
import hi from './locales/hi.json';

const i18n = new I18n({
    en,
    hi,
});

i18n.defaultLocale = 'en';
i18n.locale = 'en';
i18n.enableFallback = true;

export default i18n;