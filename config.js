// Configuration de Bourg Pointage — version Axel — MODÈLE À REMPLIR.
//
// À l'installation (voir INSTALLATION.md, étape B) : remplacer les trois
// valeurs « VOTRE_… » ci-dessous par celles du projet Supabase d'Axel et
// de SA publication GitHub Pages, puis seulement publier l'appli.
//
// - SUPABASE_URL / SUPABASE_ANON_KEY : dans le projet Supabase d'Axel,
//   Settings → API. La clé « anon » est publique par conception : elle
//   vit dans ce code publié, l'accès est encadré par les policies RLS
//   ouvertes posées par schema-axel.sql.
// - ⚠️ Ne JAMAIS mettre ici la clé « service_role » : c'est la clé
//   maître secrète du projet, elle ne doit ni circuler ni être publiée.
//   L'appli n'en a pas besoin, seule la clé anon sert.
// - APP_URL : l'adresse publique de l'appli publiée (GitHub Pages).
// - VAPID_PUBLIC_KEY : reste vide au départ. Le rappel quotidien de
//   23h30 est assuré par la tâche programmée du guetteur (voir
//   INSTALLATION.md, étape D) ; cette clé ne servirait qu'à un envoi
//   push web mis en place par le Muse d'Axel avec SON serveur d'envoi.
//
// REPLI AUTOMATIQUE : si Supabase est injoignable, l'appli retombe sur
// state.json (état MJ initial, vide/neuf dans ce kit) + localStorage
// (état joueur) et ne casse jamais ; les écritures en attente sont
// conservées dans une file locale et retentées à l'ouverture suivante.
window.APP_CONFIG = {
  STATE_SOURCE: "supabase", // "supabase" (boucle MJ) — repli auto sur "json" si la base est injoignable
  STATE_URL: "state.json",
  SUPABASE_URL: "https://hrhreubobvwyjpmbreni.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhyaHJldWJvYnZ3eWpwbWJyZW5pIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2MjAwMDMsImV4cCI6MjExMjE5NjAwM30.W_rprMFBcRRfv6GXifnXCUhGHljwE_Rbtw1JvDCztX8",
  APP_URL: "https://honkinohonki.github.io/bourg-pointage/",
  VAPID_PUBLIC_KEY: ""
};
