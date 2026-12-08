// Watchlist settings. Copy this file to config.js and fill in your own values (SETUP.md explains where to find each one).
// These keys are visible to anyone who opens your page, so use only free, public ("publishable") keys here, never secret ones.
// Your list is protected by sign-in and the database rule in SETUP.md, not by hiding these keys.
window.WATCHLIST_CONFIG = {
  supabaseUrl: "https://YOUR-PROJECT.supabase.co",   // Supabase > Project Settings > API (Project URL)
  supabaseKey: "YOUR-PUBLISHABLE-KEY",               // Supabase > Project Settings > API Keys (publishable key, starts with sb_publishable_)
  tmdbKey: "YOUR-TMDB-API-KEY",                      // themoviedb.org > Settings > API (API Key, not the Read Access Token)
  mdblistKey: "",                                    // optional: mdblist.com > Preferences > API Access (IMDb + Rotten Tomatoes ratings)
  region: "US"                                       // two-letter country code for "Where to watch", e.g. US, GB, DE, IN
};
