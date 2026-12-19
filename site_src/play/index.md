---
title: Play
hide:
  - navigation
  - toc
  - footer
---

# Play

<div class="fg-play-help" markdown>

**Write a sketch, press Run, and see it**, with nothing to install. Pick an example from the list, or start with a
blank sketch. With **Auto-run** on, the sketch runs again a moment after you stop typing. It also runs by itself when you
open an example or one of your sketches, as soon as Python is ready. A shared link, and an example from a course lesson, wait
for you to press Run: you read the code, or make your prediction, first. Turn Auto-run off and nothing runs by itself.

<ul>
<li class="fg-keys-only"><strong>Keys:</strong> <kbd>Ctrl</kbd> + <kbd>Enter</kbd> runs, <kbd>Esc</kbd> stops,
<kbd>Ctrl</kbd> + <kbd>S</kbd> shares. Click the picture to give it the mouse and keys.</li>
<li class="fg-keys-only"><strong>Numbers:</strong> put the cursor on a number and press <kbd>Alt</kbd> +
<kbd>↑</kbd> or <kbd>↓</kbd> to change it. Add <kbd>Shift</kbd> for bigger steps. Or hold <kbd>Alt</kbd> and drag it.</li>
<li class="fg-phone-only"><strong>Read mode:</strong> on a phone the code starts in Read mode. You can scroll it and select it, but it does not type and no keyboard opens. Tap <strong>Edit</strong> to change the code. Tap <strong>Done</strong> when you finish.</li>
<li class="fg-phone-only"><strong>Editing on a phone:</strong> the picture shrinks to a small one at the top, with Undo (↶), Redo (↷), Run and Done. Above the keyboard is a row of symbols. Tap one to type it. Swipe the row sideways for more. Undo takes back a symbol, a typo or a paste.</li>
<li class="fg-phone-only"><strong>One screen:</strong> on a phone Play fits the screen and the page does not scroll. The code, or the blocks, scroll inside their own box, and <strong>Edit</strong> stays at the foot of the screen.</li>
<li class="fg-phone-only"><strong>The canvas's three sizes:</strong> under the canvas, three small buttons. <strong>Minimise</strong> (a bar) folds the canvas away to give the code all the room. <strong>Restore</strong> (two arrows pointing in) puts it back above the code. <strong>Full screen</strong> (two arrows pointing out) makes the sketch fill the whole screen; your phone's Back button, Restore or Minimise bring you back. The button for the size the canvas has now is greyed out. Run unfolds a minimised canvas. In the Blocks view the canvas starts folded. The zoom (− Fit +) is in the same line.</li>
<li class="fg-phone-only"><strong>Output:</strong> the Output button under the canvas opens what your sketch printed, in a sheet from the foot of the screen. The red number counts new lines since you last opened it. Close, Esc or a tap outside closes the sheet, and Clear empties it. An error still shows in the message line.</li>
<li class="fg-phone-only"><strong>More (⋯):</strong> Auto-run, Guides, Share, Save picture and Reset are in the More menu.</li>
<li><strong>Code | Blocks:</strong> the switch by the file name shows your sketch as code or as blocks that make the same code. The blocks view takes a moment to load the first time. While the blocks show, <strong>↶</strong> and <strong>↷</strong> take back a change to the blocks and bring it back. <strong>Python on blocks</strong> shows the line of Python under each block. It starts off on a phone, and on a phone it is in the File menu.</li>
<li><strong>Share</strong> copies a link that holds your code. Anyone who opens it sees your code and can run it.</li>
<li><strong>Reset</strong> goes back to the original. Unsaved changes stay in this browser only.</li>
<li><strong>Getting Play ready:</strong> while this message stands in the middle of the picture, Python is loading. On a slow phone this can take half a minute. When it goes, Play is ready.</li>
<li><strong>Messages:</strong> the line in the bar at the top tells you what Play is doing, what it just did, and what went wrong in your sketch. A note goes after a few seconds. An error stays until the next Run. The small button with a number opens everything Play said in this visit. <strong>Clear</strong> at the end of the list empties it and the number. Opening another example starts the number again. What your sketch prints stays in Output.</li>
<li><strong>Course lessons:</strong> an example from the course shows what to predict and compare. After Compare, <strong>Extend</strong> opens the same experiment written with funground's studio tools. <strong>Keep this</strong> copies your sketch, with your note, into My sketches. If the sketch is running, it also keeps its picture, a copy of the code and a record in My files (they are called studio/001.png, studio/001.py and studio/001.json).</li>
<li><strong>My files:</strong> keep what a sketch saves, or add your own, and every sketch can open them by name. They stay in this browser only.</li>
<li><strong>More than one file:</strong> open <strong>File</strong> and choose <strong>New file</strong> to add a file such as helpers.py to your sketch. Then write <code>import helpers</code> in your main file. Run always starts the main file. Download saves a sketch with several files as a .zip, and Share puts every file in the link.</li>
<li class="fg-keys-only">Drag the bar between the code and the picture to give either one more room.</li>
<li>If the camera does not work well on your device, the <a href="camera-check/">camera check</a> shows why.</li>
<li>If your camera can change its focus, a Focus control appears under the picture while the camera is on: Auto, or a slider from near to far. A phone's front camera does not get one, because it cannot change its focus.</li>
<li>If the camera's picture has another shape than the size your sketch asked for, funground cuts evenly from the long sides, so faces keep their shape.</li>
<li>Your sketches run in a separate, sandboxed website (funground-run.github.io), so a sketch can never reach
this site.</li>
<li><strong>Your sketchbook on GitHub:</strong> from 13, sign in to GitHub from the <strong>File</strong> menu to open and save sketches in a sketchbook of your own. <a href="sketchbook/">Your sketchbook on GitHub</a> shows how.</li>
</ul>

Made for Chrome; Edge, Firefox and Safari are not tested yet. Python, funground and its drawing library load into
your browser, about 12 MB the first time and then from its cache.

</div>

<div id="funground-play" class="play">
  <noscript>The Play page needs JavaScript to run Python in your browser.</noscript>
</div>

<script>
  /* Embed mode (S-240): the class goes on at once, so the site's header never flashes in a frame. play.js reads the same address. */
  if (new URLSearchParams(location.search).get("embed") === "1") document.documentElement.classList.add("fg-embed");
</script>
<script type="module" src="play.js"></script>
