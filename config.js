// Réglages de l'appli. À modifier une seule fois.
window.CONFIG = {
  // Adresse du script Google (se termine par /exec). Voir le guide d'installation.
  SCRIPT_URL: "https://script.google.com/macros/s/AKfycbwq9N9jC0R9n538DeMmtAOEoZJjuVXY_YNSlLSvstDxjOxV82QldceRXSErDzvHVmU/exec",

  // Abonnements de la famille. Le nom de gauche s'affiche dans l'appli.
  // Celui de droite sert à reconnaître la plateforme dans les données TMDB.
  ABONNEMENTS: {
    "Netflix": "netflix",
    "Prime Video": "amazon prime|prime video",
    "Disney+": "disney",
    "Canal+": "canal",
    "Paramount+": "paramount",
    "Apple TV+": "apple tv",
    "Max (HBO)": "\\bmax\\b|hbo"
  }
};
