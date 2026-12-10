# The editor bundle

`entry.js` is the Play page's code editor (CodeMirror 6, Python colours). esbuild bundles it, with the parts of
CodeMirror it uses, into one file that is committed: `../../site_src/play/vendor/codemirror.js`. The page loads that
file from its own site, never from a CDN (several copies of `@codemirror/state` break the editor).

The parts: `completion.js` (suggestions, and which argument a value stands in), `numbers.js` (Alt+drag and Alt+Up/Down, S-208) and `values.js` (swatches, handles, and the colour, word, slider and dial popups, S-354 and S-355; the styles of its page parts are in `site_src/stylesheets/play.css`).

To rebuild after changing `entry.js`, one of these or a version in `package.json`:

    cd tools/codemirror
    npm install
    npm run build

`npm run build` runs `build.mjs`. Beside the bundle it writes `codemirror.LICENSES.txt`: the MIT text of every package
esbuild put into the bundle, taken from esbuild's own list, so it cannot drift (S-327). The bundle's first line points
to it. Commit both files.

`node_modules/` is not committed. `playwright-core` is here only for `../test_editor.mjs`.
