# nakul sethi — portfolio

Plain HTML, CSS and a little JavaScript. No build step, nothing to install.

Live at https://nakulsethi.github.io

## Changing what the site says — no code

Open the **editor page**: https://nakulsethi.github.io/edit.html

It shows the About text, classes, clubs and projects as ordinary forms. Add, edit, reorder or delete
entries, then press **Publish**. The site updates about a minute later.

The first time you publish from a browser, the editor asks for a key from your GitHub account and
walks you through making one (Publishing setup, five steps). The key is stored only in that browser.

No key handy? **Download file** gives you a new `content.js`; replace the one in this folder with it
and push.

Pictures are the one thing the editor does not upload: put them in `media/` (see `media/README.md`)
and type their path into the project's picture box.

## Everything else

| I want to change…                              | Open                          |
| ---------------------------------------------- | ----------------------------- |
| Name, email line, GitHub/LinkedIn/Resume links | `index.html`                  |
| Colours, fonts, page width                     | top of `style.css`            |
| Gear sizes, speed, tilt                        | top of `gears.js`             |
| Photos                                         | `media/` (see `media/README.md`) |

- **Update your resume:** replace `resume.pdf` in this folder with the new PDF (keep the name).
- **Add your photo:** save it as `media/profile.jpg` and follow the PHOTO note in `index.html`.
- **Change the nav or footer:** they are repeated in each HTML file, so change each one.

## Files

```
index.html         home page
coursework.html    full class list
project.html       one page that shows any project (project.html?id=<project>)
edit.html, edit.js the editor page
content.js         the About text, classes, clubs and projects — written by the editor
site.js            turns content.js into the boxes and project pages
404.html           shown for addresses that don't exist
style.css          all styling
theme.js           dark/light switch
gears.js           the spinning gears in the header
favicon.ico        the little icon in the browser tab
resume.pdf         the file the Resume link downloads
media/             pictures
robots.txt, sitemap.xml   for search engines
```

## Preview

Double-click `index.html` to open it in a browser.

## Publish

The editor publishes for you. Anything else: push to `main`, and GitHub Actions
(`.github/workflows/ci.yml`) publishes the folder to GitHub Pages as it is.
