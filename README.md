# No Man's Sky Theme Pack

**Live:** [theme.nomansskyhub.app](https://theme.nomansskyhub.app)

Turn your phone or desktop into a *No Man's Sky* terminal. 79 hand-themed icons, 17 wallpapers, 5 charging animations and the NMS alphabet as an installable font. Free, no account, for Android, iPhone, Windows, Mac and Linux.

Part of the [No Man's Sky Hub](https://nomansskyhub.app) family of fan tools.

![No Man's Sky Theme Pack site with the interactive phone mockup](screenshots/01-hero.jpg)

**Contents** — long sections are folded; tap to open.

- [What's in the pack](#whats-in-the-pack)
- [Make it yours (new)](#make-it-yours-new)
- [S Pen Icons (new, Android only)](#s-pen-icons-new-android-only)
- [Good Lock QuickStar (new, Android only)](#good-lock-quickstar-new-android-only)
- [Photo Mode Studio and Exosuit HUD Icons (new)](#photo-mode-studio-and-exosuit-hud-icons-new)
- [New here? Take the tour](#new-here-take-the-tour)
- [The site](#the-site)
- [How it's built](#how-its-built)
- [Credits](#credits)
- [Using this code?](#using-this-code)
- [Licence](#licence)

<!-- folded -->

## What's in the pack

- **79 themed icons**, each exported as transparent PNGs in 6 sizes, plus Windows `.ico` versions
- **17 wallpapers** in 6 resolutions each, for phone and desktop
- **5 charging animations** as watermark-free MP4s for Android and iPhone
- **The NMS alphabet** as an installable TTF font
- **Widget Kit** for KWGT: two NMS-styled frames, both fonts and a step-by-step clock/date widget guide
- **Setup guides** for Android launchers, iPhone, Windows and Mac

The site shows these as flat rows with crystal icons: widgets and S Pen icons, 79 NMS icons, wallpapers, charging screens, the NMS alphabet font and guides. The first three are open and **Show 3 more** reveals the rest. On the font row the icon is the word FONTS written in the NMS alphabet: tap it (or hover it on a computer) to see it decoded for a moment, or open the Alphabet Translator to decode it yourself.

![The feature rows on a phone, with crystal icons](screenshots/12-feature-rows-phone.jpg)

The rest of the page follows the same rule: no emoji. Tabs are plain text, the downloads use the crystal icons, and the **More tools** list uses each tool's own app icon, a cyan frame with amber corners, the same ones used as the favicon and the installed-app icon on every site in the family. **Make it yours** is a flat cyan outline button with a crystal icon.

<img src="screenshots/13-hero-phone.jpg" alt="The top of the page on a phone: the title, the Make it yours and Tour buttons, Install / Download and See it live" width="390">
<img src="screenshots/14-more-tools-phone.jpg" alt="The More tools list on a phone: the Hub, ATLAS, Weather, Galactic Map and Alphabet Translator, each with its framed app icon" width="390">

- **More FAQ answers.** The FAQ now covers Samsung phones, blurry icons, icons resetting after a restart and the Windows icon cache, and the same questions are in the page's search data.

- **New crystal icons.** Every icon on the Theme Pack has been redrawn in one faceted crystal style, so all six sites match, and every picture has a text description for screen readers. The icons are toned down a little so they don't shout over the content.

  <img src="screenshots/icons-crystal.jpg" alt="The new crystal icons on the Theme Pack: buttons and menus drawn as faceted cyan crystals with amber accents" width="300">


## Make it yours (new)

<details>
<summary>▸ Tap to open</summary>

The page now leads with this: the first buttons on the page are **✦ Make it yours** and **▷ Tour**, with Install / Download and See it live underneath. The top menu highlights the section you're reading.

- **Portal wallpaper:** your Traveller name (in English and in the NMS alphabet), home galaxy, home planet name, home portal address (hex and glyphs) and, if you like, your NMS friend code, on one of 15 No Man's Sky backgrounds for phone (1080x2400) or desktop (2560x1440). Switch each line on or off and watch the preview before you download. The name, galaxy and friend code come from your Hub Traveller ID if you've set one. The planet name is looked up from your address in the [Galactic Map](https://map.nomansskyhub.app)'s community edits, then [Voyager's Haven](https://havenmap.online), or you can type your own.
- **Planet of the day:** the Weather Station surveys 8 real, player-charted worlds from [Voyager's Haven](https://havenmap.online) every day. Pick one of today's and download it as a wallpaper, with its portal glyphs, hex and discoverer, plus a link to fly there on the Galactic Map.
- **Your own picture:** **📷 Use your own picture** under the backgrounds puts your name, glyphs and the rest on any photo you pick (a screenshot of your base, your ship…). It's shrunk and kept on your device only; nothing is uploaded.
- **Planet of the day with NMS Almanac:** each of today's 8 worlds now also shows the real planet from [NMS Almanac](https://nmsalmanac.com): its picture (beside the name on phone wallpapers, bottom right on desktop ones, and on each card), the planet's own portal address, weather and sentinels, with the Almanac credited on the wallpaper and under the buttons. Voyager's Haven still picks the worlds.
- **Home planet from NMS Almanac:** on the portal wallpaper, if no traveller has named your home system on the Galactic Map or Voyager's Haven, the home planet name now comes from [NMS Almanac](https://nmsalmanac.com) (shown as “planet name from NMS Almanac”). The **Home Planet widget** (widgets page) also uses the Almanac: the planet's type, weather, sentinels and picture, and the system's star, race, economy and conflict, with names a traveller gave still winning, and a “Data: NMS Almanac” link.
- **Widgets grid (v45):** seven live tiles, each a short working version of its widget: NMS Clock (portal ring in two styles, glyph ring or filled segments with lightning, or digital Traveller HUD with a world clock), Exosuit Status (battery, comms link, battery history), Weather Scan, Home Planet, Expedition, **Companion of the Day** (below) and **Planet of the Day** (the biome follows your local weather using the Weather Station rules, the date picks the planet from Voyager's Haven, with a quote of the day; since v45 the planet info and picture come live from NMS Almanac, credited under the widget). Location is only requested when you tap *Match my weather*. Shared `wmini.js` / `wmini.css`.
- **Companion of the Day (v45):** one rare (SSS) pet a day, the same for everyone (a fixed shuffle of the Xenodex list, one per UTC day), as a live scan-visor tile and a widget page (`widgets.html?w=pet`, installs to the home screen like the others). It shows the pet's photo, class and type, **what to bring to tame it** (Ion Battery for Mechanical pets, Creature Pellets for the rest, with the tip to drop the bait on the ground first if it is aggressive), its galaxy, Xenodex ID, portal address as glyphs and hex, and **Dial on Hub** / **Show on map** buttons. The alien-font line switches to English and back. A matching **Companion of the day** tab in *Make it yours* builds today's pet into a 1080 x 1920 wallpaper with your Traveller name (drawn on your device, nothing uploaded). Pet list and photos are from the [Xenodex](https://xenodexnomanssky.fun) by Belchior and the NMS Coordinate Exchange community, used with permission; photos are our own cleaned copies in `assets/pets/`, and every Xenodex link carries `ref=nmshub-map`.

![Companion of the Day widget on a phone](screenshots/18-companion-widget.jpg)

![Companion of the day wallpaper in Traveller's Personalised HUD](screenshots/19-companion-wallpaper.jpg)

- **Expedition countdown:** live time left in the current expedition (or until the next one), with a [home-screen widget page](https://theme.nomansskyhub.app/countdown.html) that installs like an app. Dates come from the No Man's Sky Wiki's List of Expeditions, redux runs included. Under the clock, the widget page also shows the live **Community Research** tier and progress (e.g. *Tier 2 of 2 · 41%*), read from Hello Games' official Galactic Atlas, the same number as its [Community Research](https://galacticatlas.nomanssky.com/poi/community-research) sidebar; tap it to open that page.

**🔔 Tell me about new wallpapers & icons** (under Downloads) turns on a phone notification when something new is added. New things are listed in `updates.json` (`id`, `date`, `en` text); the Weather station's alert server sends the newest one once (`nms-push.js`).

Everything is drawn in your browser; nothing is uploaded. The only thing sent anywhere is your portal address, to look up the planet name.

![Portal wallpaper options: all lines off, then name, planet and friend code, then adding the NMS-font name, the hex address and the glyphs](screenshots/07-wallpaper-options.jpg)

![Portal wallpaper, planet of the day and the expedition countdown](screenshots/05-make-it-yours.jpg)

![Making a portal wallpaper: tapping in the glyphs, changing the background, planet of the day and the countdown](screenshots/06-make-it-yours.gif)

</details>

## S Pen Icons (new, Android only)

<details>
<summary>▸ Tap to open</summary>

Six No Man's Sky floating icons and pointers for the Samsung Galaxy S Pen, to use with Good Lock > Pentastic. Fan-made and AI-assisted, not official.

- **Pick one, change what you like:** choose a picture, then switch between **Pointer**, **Floating icon** or **Both**, so the pen tip and the floating icon can be different pictures.
- **To-scale phone preview:** drag the S Pen around the phone (it leans as it moves) and change the wallpaper. Double-tap the floating icon (or double-tap with the pen tip over it) to open Samsung's side panel, which grows up from the bottom.
- **See it on a real Galaxy:** a short picture and video pop-up recorded on a real phone.
- **Downloads:** 512 px PNG for the icon you are looking at, or all six in one zip. A folded four-step how-to covers Pentastic.
- **Pen sounds:** two short No Man's Sky sounds, one for pulling the S Pen out (Confirm) and one for putting it back (Technology Installed). Play or download each, then set them in Pentastic under Custom sounds (Remove sound, Insert sound). The how-to has a picture of the Pentastic box. A NORMAL / QUIET switch gives a quieter copy of both sounds, because Pentastic ignores the phone's volume sliders. Fan-made, not official.
- **Make your own:** a link to the Exosuit HUD Icons tab in [Photo Mode Studio](photo-studio.html#icon), which links back here.
- Android only. Touch handling is on the phone mock only, so the page still scrolls normally. Translated into the same languages as the rest of the site. Code in `spen.js` and `spen.css`, images in `assets/spen/`.

![S Pen Icons on a phone: the picker, Pointer / Floating icon / Both, and the to-scale phone](screenshots/11-spen-icons-phone.jpg)

![S Pen sounds: play or download the pen out and pen in sounds](screenshots/17-spen-sounds-phone.jpg)

![S Pen Icons on desktop](screenshots/11-spen-icons-desktop.jpg)

</details>

## Good Lock QuickStar (new, Android only)

A folded section for Samsung Galaxy phones: put No Man's Sky pictures on the Quick Panel buttons with Good Lock > QuickStar > Edit panel style > Panel button layout. Fan-made and AI-assisted, not official.

- **Three styles:** A plain (one picture sliced across every button), A with icons (the same plus NMS icons on 6 buttons) and B showcase (a different picture on every button). Set A and set B are one zip each. The note says it is what could be done, so trial and error is expected.
- **Numbered buttons:** every picture file starts with its button number (1 to 16) and each zip has a Number guide picture, so any style can go on any button.
- **6 steps with pictures:** Panel theme, the + button and the seven Theme Park colours (hex codes shown as text, so they can be copied), with a picture marking where each goes.
- Coloured rims on Dark mode (5) and Sound (7) so the phone's own moon and speaker still look part of the set.
- Android only. Translated into the same languages as the rest of the site. Code in `quickstar.css` and the section in `index.html`, images and zips in `assets/quickstar/`.

![Good Lock QuickStar section on a phone](screenshots/20-quickstar-phone.jpg)

![NMS Clock in the filled segments style](screenshots/21-clock-filled-segments.jpg)

## Photo Mode Studio and Exosuit HUD Icons (new)

<details>
<summary>▸ Tap to open</summary>

One page, [photo-studio.html](photo-studio.html), with two tabs. Everything is drawn in your browser: nothing is uploaded, and your settings stay on the device.

- **Photo Mode Studio:** pick one of your own screenshots (or the sample), drag and zoom it, add an NMS-style look (Natural, Vivid, Warm dusk, Cold, Noir, Neon) with an Intensity slider, fine-tune it, and save it as a wallpaper for your device, an Android phone, an iPhone, or a desktop at 1080p, 1440p or 4K.
- **Traveller HUD:** an optional overlay with your Traveller name, portal glyphs and hex address (filled in from the details you already gave the site). Drag it where you want it, or use the **Game style** layout: just the glyph strip, the galaxy name and the hex, like the address shown in the game's own photo mode.
- **Exosuit HUD Icons:** make an icon from an NMS picture or your own picture. Styles are Basic, Glass, Duotone, Gradient, Film grain and Glow, with Shine, colour, colour grade, nine shapes (circle, squircle, square, hexagon, diamond, octagon, shield, wide, tall) and **My styles**, saved on the device.
- **Fabricate:** save the icon you are looking at, or **Fabricate all (ZIP)** to apply your style to all the icons at once. A note at the bottom links to the [S Pen Icons](#s-pen-icons-new-android-only).
- Translated into the same languages as the rest of the site. Code is in `photo-studio.html`, with icons from `assets/icons/` and the glyph images in `assets/studio/`.

<img src="screenshots/15-photo-studio-phone.jpg" alt="Photo Mode Studio on a phone: a screenshot with the Traveller HUD, the zoom slider and the filters" width="390">
<img src="screenshots/16-exosuit-hud-icons-phone.jpg" alt="Exosuit HUD Icons on a phone: the icon picker, a live preview and the styles" width="390">

</details>

## New here? Take the tour

First-time visitors get a small **New here? ▶ Take the tour / Dive in** box (shown once, never again). The tour dims the page and spotlights Install / Download, the personalised HUD, widgets, the NMS font, S Pen icons, the live preview and How to apply, one step at a time with Back / Next / Skip. Replay it any time from the **▷ TOUR (next to See it live)** button. The phone's Back button closes it, and it's translated into every language the site offers. Shared `nms-tour.js`, the same file on every nomansskyhub.app site.

The last step is **Your language**: it points at the 🌐 button, because one choice there changes every site in the family.

**Back to top.** Once you scroll down, a teal ⇧ arrow appears in the bottom-right corner. Tap it to glide back to the top (instant with reduced motion). It's the same arrow on every No Man's Sky Hub site.

<img src="screenshots/08-tour.jpg" alt="Left: the New here? Take the tour prompt. Right: tour step 2 of 6, Your personalised HUD" width="560">

## The site

<details>
<summary>▸ Tap to open</summary>

- An interactive phone mockup and a live grid of every icon
- A live NMS alphabet translator and glyph chart
- A drag-to-compare before/after slider, and before/after desktops for Windows and macOS
- Platform-aware install as an app (Android prompt, iPhone guide)
- **Share buttons.** Reddit, X and Discord. Discord has no share link, so the Discord button copies a short message with the link, says “Copied — paste it in any server or DM”, and opens Discord so you can pick where to post it.
- **Calm mode.** A small **Calm** switch in the bottom-left corner swaps the patterned and image backgrounds for a plain dark one, for anyone who finds the page busy. It's shared across the whole No Man's Sky Hub family (one switch turns it on for every site), in `calm.js`.
- **Your language.** The 🌐 button switches the page between English, Español, Deutsch, Nederlands, Polski, Français, Português (Brasil), Italiano, Русский, Українська, 简体中文, 日本語 and 한국어. The widgets and the countdown page follow it too, with dates in your language. The choice is shared by the whole No Man's Sky Hub family: pick it once and every site follows (a small cookie on `.nomansskyhub.app`; when you pick a language, an anonymous count of which one is sent to the site's cookie-free GoatCounter stats, so we can see which languages people use). On a first visit the page offers your phone's language once instead of switching by itself. Names, glyphs and portal addresses stay as they are. It lives in `lang.js` (the same file on every site), with one small pack per language in `lang/` and a font for Polish letters in `fonts/`.
- **Always the newest version.** An installed app on a phone isn't reloaded when you switch back to it, so it could keep showing an old version until it was closed and reopened. Now, each time you come back to it (and every 30 minutes while it stays open), it checks for a new version. If one is live, a small bar says “New version ready · tap to update”, in your language. One tap reloads in place; × hides it. It never reloads by itself, so nothing you're in the middle of is lost. It lives in `nms-update.js`, the same file on every site.
- **⟳ Refresh.** In the installed app there's no browser reload button (and pull-to-refresh doesn't work everywhere), so a small ⟳ button sits next to the language button. Tap it and it checks for a new version and reloads in place, on the same view. It only shows in the installed app. After a big batch of updates, the first open on that day says “✓ Updated · that's the last update today”, so nobody wonders if more pop-ups are coming. The old nms-theme-pack.netlify.app address now sends search engines here with a permanent (301) redirect.

  <img src="screenshots/09-update-bar.jpg" alt="The update bar at the bottom of the page on a phone: New version ready, tap to update, with a close button" width="390">

- **Patch notes after a big update.** After you tap the update bar (or the first time you open a new version) a short pop-up says what changed, with NEW / IMPROVED / FIXED tags: a scan line sweeps down the screen and the panel appears behind it. It shows once per version, in your language, and only the newest notes if you skipped a version. The "already seen" mark is a small shared cookie, `nms_pn`, kept for 7 days across all the sites (it holds only the release date, like the language cookie), so going from the Hub to the Map to the Theme Pack doesn't repeat the same pop-up.

  <img src="screenshots/10-patch-notes.jpg" alt="The patch notes pop-up on a phone: System update received, Patch notes with the version, and the list of changes with NEW and IMPROVED tags" width="390">


![Drag-to-compare: stock icons vs the NMS Theme Pack](screenshots/02-before-after.jpg)

![A Windows desktop before and after the pack](screenshots/03-desktop-transformed.jpg)

<img src="screenshots/08-languages.jpg" alt="The Theme Pack on a phone: the language picker (left) and the page in Italiano (right)" width="560">

- **★ Reviews & feedback.** The REVIEWS & FEEDBACK button in the footer (and a new last FAQ, "Found a bug or have an idea?") opens the same pop-up as the Hub: leave a review (stars, and an "OK to show" switch), report a bug (your device type and browser are added so it can be fixed faster) ask for something new, or pick the 4th chip, **Other**, for a plain question. You can add your email if you'd like a reply (used only as the email's reply-to, never saved). This site is ticked for you. Everything goes to elegra1965 through the Hub, and nothing shows on the site without his OK. In all 8 languages; the question at the top now reads "What's it about, traveller?".

  <img src="screenshots/10-reviews-feedback.jpg" alt="The Reviews and feedback button in the footer and the pop-up it opens, on a phone" width="560">

  <img src="screenshots/11-feedback-other-reply-email.jpg" alt="The feedback pop-up with the four chips (Review, Bug, Idea / request, Other) and the optional reply email (example text)" width="390">

</details>

## How it's built

<details>
<summary>▸ Tap to open</summary>

A plain HTML/CSS/JavaScript site with no build step. Deployed on Netlify straight from this repo: every push to `main` goes live.

| Path | What it is |
|---|---|
| `index.html` | The download site |
| `polish.css`, `polish.js` | HUD-style card treatment and line icons (v2.2 polish) |
| `studio.js`, `studio.css`, `assets/studio/` | "Make it yours": portal wallpaper, planet of the day and the countdown card |
| `photo-studio.html` | Photo Mode Studio and Exosuit HUD Icons |
| `spen.js`, `spen.css`, `assets/spen/` | The S Pen Icons card and its downloads |
| `assets/crystal/` | Crystal icons and the framed tool icons used on the page |
| `wmini.js`, `wmini.css`, `assets/potd-facts.json`, `assets/portal-centre.mp4` | The live widget tiles and widget pages (clock, status, weather scan, home planet, planet of the day) |
| `pet.js`, `pet.css`, `assets/pets/` | Companion of the Day: tile, widget page, wallpaper drawing, 448 pet photos and `pets.json` |
| `expedition.js`, `countdown.html`, `countdown.webmanifest` | Expedition dates from the NMS Wiki and the installable countdown widget page |
| `_redirects` | Same-origin proxy `/nms-api/*` to the Galactic Atlas API (Community Research on the countdown page) |
| `preview.html` | Full phone preview |
| `HOW_TO_APPLY_ICONS.html` | Setup guide |
| `android_icon_pack_mapping.xml` | Launcher mapping for icon-pack apps |
| `assets/*.zip` | The downloads: icons, wallpapers, charging animations, widget kit |
| `assets/icons/`, `assets/widgets/` | Icon previews and widget kit files |
| `sw.js`, `manifest.json`, `pwa/` | Install and offline support |
| `lang.js`, `lang/`, `fonts/` | Language picker and translations, shared by every Hub site |

</details>

## Credits

- NMS Alphabet font by seontonppa (built with FontStruct), used with permission
- Planet info and planet pictures (Planet of the day, Home Planet widget, home planet name): [NMS Almanac](https://nmsalmanac.com) by Borjomi
- Player-charted worlds: [Voyager's Haven](https://havenmap.online)

## Using this code?

It's free to use under the MIT licence. If you use any of it in your own project, site, video or post, please credit **elegra1965 / No Man's Sky Hub** with a link to [nomansskyhub.app](https://nomansskyhub.app). The MIT licence also asks you to keep the copyright notice in `LICENSE` with any copied code.

## Licence

The code is MIT licensed (see `LICENSE`). Game names, icons and imagery belong to Hello Games and are not covered by that licence.

*An unofficial, fan-made project. Not affiliated with, sponsored by, or endorsed by Hello Games.*

Built by elegra1965.
