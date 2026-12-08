# Watchlist

A personal movie and TV watchlist you host yourself. It's a single web page (`index.html`, no build step) that works in Safari on a Mac and as a home-screen app on iPhone. Each person runs their own copy with their own free accounts, so your list stays yours.

**To make your own copy, follow [SETUP.md](SETUP.md)** (about 30 minutes, free plans only).

![Your list: wide picture banners; hovering on a Mac shows scores, genres and the start of the plot](docs/screenshots/list.jpg)

| Details | Cast and where to watch |
|---|---|
| ![Details of a title with scores, Mark watched and Remove](docs/screenshots/details.jpg) | ![Plot, facts, cast photos and streaming services](docs/screenshots/details-cast.jpg) |

## What it does

- **Two views:** *To Watch* and *Watched*. Marking a title watched moves it to Watched; "Add to list again" brings it back. Undo for 15 seconds after adding a title or marking it watched.
- **Search and add:** search movies and shows; each result has an Add button and a preview. Titles already on the list say so.
- **Rich details:** scene picture, plot, genres, IMDb and Rotten Tomatoes scores, where to stream it in your country, director or creator, and the main cast. Tap an actor to see their other films and shows and add them.
- **Filters and sort:** type, language, streaming service, genre, rating and year.
- **Look:** wide picture banners with each title's highlight colour taken from its poster. Light and dark follow your device.
- **Add from Google:** a Safari bookmark (Mac) and a Shortcut in the Share menu (iPhone) send a title from a Google search straight to your list.
- **Private:** email and password sign-in; database rules let only your account read or change the list.

## How it's built

| Part | What it uses |
|---|---|
| Page | One `index.html` (HTML, CSS and plain JavaScript) |
| Settings | `config.js` (your keys and country; copy `config.example.js`) |
| Database and sign-in | [Supabase](https://supabase.com), table `watchlist`, row-level security (database rules) |
| Movie and TV info, pictures, cast | [TMDB](https://www.themoviedb.org) |
| Streaming availability | TMDB's watch-provider data from JustWatch |
| Ratings (optional) | [MDBList](https://mdblist.com) |
| Hosting | Any static host; the guide uses [Netlify](https://www.netlify.com) |

Saved per title: the basics (title, type, year, TMDB id), genres, poster, scene picture (`backdrop_path`), plot (`overview`), ratings, streaming services and dates. In `backdrop_path` and `overview`, `null` means not looked up yet and `""` means TMDB has none; older titles are filled in a few dozen per visit. Cast, director and actor pages are loaded when opened and not saved. Poster colours are cached on the device.

The app accepts `?add=Title&year=YYYY&type=movie|tv` and `?from=<Google search link>` in its address (used by the bookmark and the Shortcut).

## Keys and privacy

Only public, free keys go in `config.js`: they are visible to anyone who opens the page. Never put a secret or `service_role` key in it. Your list is protected by the sign-in and the database rule in the setup guide, not by hiding the keys. If you keep your copy on GitHub, keep that repository private.

## Credits

Movie and TV data and images from [TMDB](https://www.themoviedb.org). This product uses the TMDB API but is not endorsed or certified by TMDB. Streaming data by JustWatch, via TMDB. Ratings from MDBList. Titles use the Oswald font from Google Fonts.

TMDB's API is free for non-commercial use with attribution; check [TMDB's terms](https://www.themoviedb.org/api-terms-of-use) before using it any other way.

## License

[MIT](LICENSE)
