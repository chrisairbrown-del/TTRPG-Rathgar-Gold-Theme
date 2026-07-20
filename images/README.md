# Backdrop images go here

Rathgar ships with no backdrop images. Dashboard-style notes and Canvas
cards support an optional background photo, but you provide it.

## How to add one

1. Drop your image into this folder.
2. Open **Settings -> Style Settings -> Rathgar** and paste a matching
   `url(...)` value into the backdrop field for the slot you want:
   - **Session-dashboard note backdrop** -- applies to any note tagged
     `cssclasses: [dashboard-sr]`
   - **World-building dashboard note backdrop** -- applies to any note
     tagged `cssclasses: [dashboard-wb]`
   - **Canvas card backdrop** -- applies to a crimson-metadata card
     (`[!card|crimson]`) inside a Canvas board

   Example: if you add `images/my-backdrop.jpg`, paste
   `url("images/my-backdrop.jpg")` into that field.

Don't have Style Settings installed? You can still set the backdrop by
hand: open `theme.css` and replace the matching `--rg-backdrop-*: none;`
line near the top of the file with your `url(...)` value.

## Sizing recommendations

- **Aspect ratio:** wide/landscape (roughly 16:9 to 21:9). Dashboard
  backdrops fill the full note width behind a dark gradient overlay;
  a portrait image will crop heavily.
- **Resolution:** 1600x900 is plenty for the dashboard-note backdrops.
  Canvas card backdrops render much smaller (card-sized), so 800x450
  is enough there -- a full-resolution photo just adds load time with
  no visible benefit.
- **File size:** keep each image under ~300KB (compress as JPEG,
  quality 75-85) so the vault stays fast to sync and load.
- **Tone:** these render under a dark gradient overlay (or none at all
  in light mode, where backdrops are suppressed entirely) -- a photo
  that's already fairly dark/moody reads best; a bright image will
  wash out under the overlay in dark mode and won't show at all in
  light mode.
