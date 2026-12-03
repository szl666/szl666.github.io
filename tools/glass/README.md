# Navigation glass

`assets/js/glass.js` is built from this folder. It mounts [Glisse](https://github.com/0kzh/glisse)'s
`Glass` (Apple's Liquid Glass for the web) inside every `[data-glass]` element on the page: the
navigation bar and the back-to-top button.

The site itself has no build step. Those two elements are already frosted in plain CSS
(`.nav-glass` in `style.css`), so the page looks right before the script loads, and if it is
removed: delete the `<script src="assets/js/glass.js">` line in `index.html` to go back to CSS only.

Rebuild after changing `entry.js` or the Glisse version:

```sh
cd tools/glass
npm install
npm run build
```
