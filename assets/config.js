// ============================================================
// MeloWave Tune — configuration centrale du site
// Encaissement décidé par Nathan : Payhip (marchand officiel, TVA gérée,
// paiement direct sur son PayPal). CHECKOUT_URL pointe sur la fiche
// Payhip ; ne pousser ce fichier qu'à la publication de la fiche.
// Tant qu'une valeur contient "TODO", les boutons correspondants
// affichent un message « bientôt disponible » au lieu d'un faux lien.
// ============================================================
window.MELOWAVE_CONFIG = {
  // Fiche Payhip de la boutique MELOWAVESTUDIO, en vente depuis le 2026-12-17.
  CHECKOUT_URL: "https://payhip.com/b/9mOx7",

  // Zip d'essai 14 jours : release GitHub v1.0.1 (le plugin fonctionne
  // en essai complet 14 jours, puis demande une clé de licence).
  TRIAL_DOWNLOAD_URL: "https://github.com/nathan0and1-web/melowave-tune/releases/download/v1.0.1/MeloWaveTune-Windows.zip",

  PRICE_LAUNCH_EUR: "29 €",
  PRICE_REGULAR_EUR: "39 €",
  SUPPORT_EMAIL: "melowawestudio75@gmail.com",
  TIKTOK_URL: "https://www.tiktok.com/@melowavestudio8",
  STUDIO_URL: "https://melowawestudio.netlify.app"
};
