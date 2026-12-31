# Kamil Ahmad, academic portfolio

A plain HTML site with no build step. The words and photos live in `content/`, one file for each section.

| To change | Edit |
| --- | --- |
| Publications, citations, h-index | `content/publications.js` |
| Education | `content/education.js` |
| Experience | `content/experience.js` |
| Projects and skills | `content/projects.js` |
| Days in Japan, press | `content/japan.js` |
| Industrial training | `content/training.js` |
| Clubs, sport, events | `content/leadership.js` |
| About text, summary card | `content/about.js` |
| Opening line, thesis, contact | `index.html` |

`build-page.js` turns those files into the page. No need to touch it.

## Edit on GitHub

Open the file, press the pencil, make the change, press **Commit changes**. The site updates in a minute or two.

- **Add:** each file starts with a template. Copy it, paste it into the list where it should appear, and fill it in.
- **Hide:** change `hide: false` to `hide: true`. Change it back to show it again.
- **Reorder:** items appear in the order they have in the file.
- **Photos:** upload the picture into `img/` first (Add file, Upload files), then write its name in the content file. Keep each photo under about 500 KB.

The number of papers and journal articles is counted from `publications.js`, everywhere on the page. A `manuscript` is shown but not counted; change its `type` to `journal` when it is published. Citations and h-index are typed by hand, once, in the same file.

## If a section disappears

There is a typing slip in that section's file, usually a missing comma or backtick. The rest of the site keeps working. Open the file's **History** on GitHub to see the last change, and fix it there.

## Edit on your computer

Open `index.html` in a browser to check the change, then:

```
git add .
git commit -m "Add new paper"
git push
```
