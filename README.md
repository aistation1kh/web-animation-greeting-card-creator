# Web Animation Greeting Card Creator

A small, self-contained web app for creating animated vertical greeting cards in a 9:16 format. Choose an occasion, names, message, color palette, and motion style, then preview the card live. The app exports a 270 × 480 animated GIF after an explicit browser confirmation.

## Run locally

Open `index.html` in a modern browser, or serve this directory with any static file server, for example:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. No build step or external runtime dependency is required. Card content stays in the browser and is not uploaded.

## Export approval

Selecting **Export animated GIF** asks for confirmation before generating and downloading the file. Canceling leaves the card unchanged.

## Issue review automation

The planned personal automation is intentionally read-only and paused until sample testing and explicit activation approval. It should read only issue titles and descriptions, return its suggestions in the automation run result, and never write to issues or access other repositories.
