// Les histoires des Prophètes publiées sur la chaîne YouTube (@NajomSaghira).
// Pour ajouter un épisode : ajouter une ligne ici (fr = id de la vidéo française,
// arId = id de la version arabe ; en = id de la version anglaise ; chacun peut être absent).
// Les vidéos qui ne sont plus publiques sont masquées automatiquement au build.
export const stories = [
  { name: 'Mohammed ﷺ', ar: 'محمد', emoji: '🕷️', hook: 'Une araignée a caché le Prophète ﷺ !',    fr: 'LMZfHKtzss8', arId: null },
  { name: 'Îsâ',       ar: 'عيسى',   emoji: '👶', hook: 'Un bébé a parlé dans son berceau !',        fr: 'PBauWx_BvF4', arId: '1uZPWdXafqA' },
  { name: 'Daoud',     ar: 'داوود',  emoji: '🐑', hook: 'Les montagnes chantaient avec lui !',       fr: 'mHY7RNCKioo', arId: 'AEg_eldsKbg' },
  { name: 'Youssef',   ar: 'يوسف',   emoji: '🐺', hook: "Ce n'est pas le loup ! Racontée par Wael le petit loup", fr: '_1tlwdJro4E', arId: 'T1DcWRiptyw' },
  { name: 'Soulayman', ar: 'سليمان', emoji: '🐜', hook: 'Une fourmi a arrêté une armée !',          fr: 'rFLnZKPyOJA', arId: 'vQ0Udd_A9lM' },
  { name: 'Ibrahim',   ar: 'إبراهيم', emoji: '⭐', hook: "L'étoile, la lune, le soleil… Racontée par Salma la colombe", fr: null, arId: 'Fu5CZGbxz6Q', en: '7o0ILgTxPVY' },
  { name: 'Younes',    ar: 'يونس',   emoji: '🐋', hook: 'Racontée par Léo le dauphin',              fr: 'bKFfWGNJ3og', arId: 'iqWvQUCy2us', en: 'lmRyB_kubrA' },
  { name: 'Moussa',    ar: 'موسى',   emoji: '🐊', hook: 'Racontée par Nilo le petit crocodile',     fr: 'oSS6knrQhO8', arId: '3JIiVSrPNDE' },
  { name: 'Adam',      ar: 'آدم',    emoji: '🐍', hook: "Ce n'est pas le serpent ! Adam et Hawa",    fr: 'rE-x-ZA7ISo', arId: 'T3opGNWTQdA' },
  { name: 'Nouh',      ar: 'نوح',    emoji: '🌊', hook: "Racontée par les animaux de l'arche",      fr: 'srv5M3jML2E', arId: '46U_jen4ej0' },
  { name: 'Ayoub',     ar: 'أيوب',   emoji: '🐦', hook: '« Tiens bon », chantait Sabra le petit oiseau',fr: 'L_IWY0sqdTo', arId: 'S4wlwZ55CvE' },
  { name: 'Maryam',    ar: 'مريم',   emoji: '🌴', hook: 'Racontée par Qitta la petite chatte',      fr: 'oT2pfXeUwII', arId: 'OTlbSW735W8' },
  { name: 'Lout',      ar: 'لوط',    emoji: '🌙', hook: 'Racontée par Hamouda le petit âne',         fr: null,          arId: '-m10-a8ogiU' },
  { name: 'Les Gens de la Caverne', ar: 'أهل الكهف', emoji: '🐶', hook: 'Ils ont dormi 309 ans !', fr: null,          arId: 'OvfA6ZMUn9E' },
  { name: 'Salih',     ar: 'صالح',   emoji: '🐪', hook: 'Racontée par Alwa la petite chamelle',     fr: null,          arId: 'ys3LOlb0RSk' },
];

// Comptines (hors histoires des Prophètes) et longues compilations.
export const songs = [
  { name: "L'alphabet arabe",            ar: 'الحروف العربية',   emoji: '🔤', hook: 'Les 28 lettres, de Alif à Ya, en chanson', id: 'U3vMkTVHW6w' },
  { name: 'Bismillah',                   ar: 'بسم الله',         emoji: '🐻', hook: 'La chanson pour bien commencer', id: 'b0uccPANcGg' },
  { name: "Les 5 piliers de l'Islam",    ar: 'أركان الإسلام',    emoji: '🦁', hook: 'Un, deux, trois, quatre, cinq !', id: '_Qvu0Ez36TU' },
  { name: "Les 12 mois de l'Islam",      ar: 'الأشهر الهجرية',   emoji: '🌙', hook: 'Le calendrier musulman en chanson', id: 'sU3ul8JqdXk' },
  { name: 'La berceuse des étoiles',     ar: 'تهويدة النجوم',    emoji: '⭐', hook: "Une chanson douce pour s'endormir", id: '5MOTpzFg8_E' },
];
export const compils = [
  { name: 'Les histoires des Prophètes', emoji: '🌙', hook: '14 histoires en chanson — 40 minutes', id: 'gDUwz8w0kBM', lang: 'FR' },
  { name: "Les animaux dans l'Islam",    emoji: '🐪', hook: '20 histoires vraies du Coran', id: 'A2ShTlwp6vk', lang: 'FR' },
];

