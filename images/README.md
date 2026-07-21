# Backdrop images go here

This folder is empty on purpose. TTRPG - Rathgar Gold ships with no
backdrop images at all. Dashboard-style notes and Canvas cards support
an optional background photo, but you provide it.

The easiest way is the [CSS Resource Variables](https://github.com/chrisairbrown-del/CSS-Resource-Variables)
plugin, see the main README's **Optional backdrop photos** section.
This file walks through the manual fallback for anyone who doesn't
want to install an extra plugin.

## Why this is more manual than it sounds like it should be

Obsidian doesn't load `theme.css` as a linked file with its own folder
context; it reads the file as text and injects it into the app, so a
short relative path like `images/my-backdrop.jpg` can't resolve to a
file on your disk. Full local-file URLs (`file:///...`, `app://local/...`)
don't work either, both were tested directly and failed. Without a
plugin, the only method confirmed to work is a base64 `data:` URI
pasted straight into `theme.css`, the same way this theme's own fonts
are bundled.

## How to add one

1. Add `cssclasses` to the frontmatter (the `---`-delimited block at the
   very top of the note) of whichever note type you want a backdrop on.
   Any class containing "dashboard" works; add "sr" too for the session
   accent and backdrop slot. For example:

   ```yaml
   ---
   cssclasses: [my-session-dashboard-sr]
   ---
   ```

2. Convert your chosen image to a base64 `data:` URI. Any "image to
   base64" converter works, or from a terminal:

   ```
   # macOS/Linux
   base64 -i your-image.jpg | tr -d '\n'

   # Windows PowerShell
   [Convert]::ToBase64String([IO.File]::ReadAllBytes("your-image.jpg"))
   ```

3. Open `theme.css` and find the matching `--rg-backdrop-*: none;` line
   near the top of the file. Replace `none` with
   `url("data:image/jpeg;base64,<paste the long string here>")`,
   keeping the quotes:

   - `--rg-backdrop-session` -- applies to any dashboard note that also
     has "sr" in its `cssclasses`
   - `--rg-backdrop-world` -- applies to any dashboard note without "sr"
   - `--rg-backdrop-canvas-card` -- applies to a crimson-metadata card
     (`[!card|crimson]`) inside a Canvas board

4. Reload the note (close and reopen the tab, or reload the vault) to
   see it applied.

This is genuinely more work than "drop a file in a folder." If that
sounds like too much, install CSS Resource Variables instead, it does
the same thing through a real file picker. Either way, everything
stays offline with no network call.

## Sizing recommendations

- **Aspect ratio:** wide/horizontal (roughly 16:9 to 21:9). Dashboard
  backdrops fill the full note width behind a gradient overlay; a
  portrait image will crop heavily.
- **Resolution:** 1600x900 is plenty for the dashboard-note backdrops.
  Canvas card backdrops render much smaller (card-sized), so 800x450
  is enough there -- a full-resolution photo just adds to the already
  -large base64 string with no visible benefit.
- **File size:** keep the source image under ~150KB before converting
  (base64 inflates size by roughly a third) so `theme.css` doesn't
  balloon and the vault stays fast to sync and load.
- **Tone:** dashboard backdrops render under a gradient overlay, dark
  in dark mode, light in light mode, so the same image needs to hold up
  under both. A photo that's too extreme either way (very dark or very
  bright) will wash out under whichever overlay doesn't match it.
