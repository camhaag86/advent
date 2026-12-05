# Dennie's Xmas Calendar

This is a static GitHub Pages site. `index.html` requests one prize file for the current date in Copenhagen time, such as `prizes/2026-12-05.json`.

## Add a prize

Create a JSON file in `prizes/` named with its date (`YYYY-MM-DD.json`) before that day. Each file contains that day's title and description:

```json
{
  "title": "Prize title",
  "description": "Prize description"
}
```

Keep prize files separate. The page requests only today's file and does not include future prize text in `index.html`.

## Enable GitHub Pages

In **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/(root)`, then save. The site URL is `https://camhaag86.github.io/advent/`.

Prize files are in this public repository, so anyone who browses the repository can read them. The separation keeps future prizes out of the page's source and its network request until their date.
