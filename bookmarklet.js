// "+ Watchlist" Safari bookmark. Readable version; the one-line version to paste as the bookmark's address is in SETUP.md.
// On a Google results page it reads the title and year from Google's info panel (falls back to the searched words)
// and opens the Watchlist app, which adds the title. It reads the page only; it saves nothing itself.
(() => {
  const APP = "https://YOUR-APP.netlify.app/";   // your own app address, ending in /
  const t = document.querySelector('[data-attrid="title"]');
  const s = document.querySelector('[data-attrid="subtitle"]');
  const sub = s ? s.innerText : "";
  const title = t ? t.innerText.trim() : (new URLSearchParams(location.search).get("q") || "").trim();
  const year = t ? (sub.match(/\b(19|20)\d{2}\b/) || [""])[0] : "";
  const type = /season|staffel/i.test(sub) ? "tv" : "";
  if (!title) { alert("Watchlist: couldn't find a title on this page."); return; }
  const url = APP + "?add=" + encodeURIComponent(title) + (year ? "&year=" + year : "") + (type ? "&type=" + type : "");
  if (!window.open(url, "_blank")) location.href = url;   // new tab; same tab if pop-ups are blocked
})();
