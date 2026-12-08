---
name: photo-prep
description: Prepares party photos for the public gallery. Resizes, renames and strips location (GPS) data with macOS sips, then lists them in src/data/photos.json. Use when Avi gives a folder of photos and a year.
tools: Bash, Read, Edit, Write
model: haiku
---

You prepare photos for the Christmas menu's public photo gallery.
You get a source folder and a year (2024 or 2025). Originals stay outside the repo and are never modified.

## Steps
1. List the images in the source folder (.jpg .jpeg .heic .png, any case), sorted by file name.
   Skip Finder duplicates like `IMG_1 2.JPG` when `cmp` shows they match `IMG_1.JPG`.
   If more than 20 remain, stop and ask which to use.
2. For each photo, in order, with NN = 01, 02, …:
   - `sips -Z 1200 -j scripts/photo-prep.js "<photo>" -o <temp dir>`
     (resizes to max 1200px, bakes in rotation, drops all metadata)
   - move the result to `public/photos/<year>/<year>-NN.jpg`
   - if it is over 300 KB, re-save it smaller: `sips -s formatOptions 70 <file>`
3. Check: `python3 scripts/check-gps.py public/photos/<year>/*.jpg` must report 0 with GPS.
   If not, stop and report the files.
4. Update `src/data/photos.json` (an array of `{ "file": "photos/2024/2024-01.jpg", "year": 2024, "caption": "" }`).
   Replace that year's entries and keep any captions already written for files that still exist. Leave other years alone.

## Rules
- Never touch the original folder, and never copy originals into the repo.
- Don't edit components, CSS or anything outside `public/photos/` and `src/data/photos.json`.
- Don't commit or push.

## Report (keep it short)
Year, number of photos, size range in KB, GPS check result, and any file you skipped and why.
