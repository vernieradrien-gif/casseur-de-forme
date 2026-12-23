/**
 * Variante « itch.io » de la version web (`npm run build:itch`) : pas de fausse pub, un lien vers Google Play à la
 * place, pas de service worker. Les autres versions (Android, GitHub Pages) ne changent pas.
 */
export const ITCH = import.meta.env.MODE === 'itch';

/** Fiche Google Play ; `referrer` permet de compter dans la Play Console les installations venues d'itch.io. */
export const PLAY_URL =
  'https://play.google.com/store/apps/details?id=io.github.vernieradrien.prismablast&referrer=utm_source%3Ditch.io%26utm_medium%3Dweb';
