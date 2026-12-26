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

The personal issue-review automation has not been created: GitHub reported that Copilot cloud agent is not enabled for this repository. When that capability is available, the approved design is to keep it read-only and paused through sample testing and explicit activation approval; read only issue titles and descriptions; return its issue number, suggested labels, and feature recommendations in the run result; and never modify issues, post comments, or access other repositories.
