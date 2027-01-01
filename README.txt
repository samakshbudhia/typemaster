Type Master
===========

Type Master is a small browser-based typing practice app built with HTML, CSS,
and JavaScript. Each round creates a passage from 15 randomly selected words.

How to play:
1. Open the page and start typing the displayed passage.
2. The 30-second timer starts with your first keystroke.
3. Correct characters turn green, incorrect characters turn red, and the next
   character to type is underlined.
4. Your WPM and accuracy update as you type.
5. Click Reset or press Escape to start a new round.

Scores:
WPM estimates words typed per minute, counting five characters as one word.
Accuracy is the percentage of typed characters that match the passage.

Run locally:
Open index.html in a browser. Alternatively, start a local server in this
folder with:
python3 -m http.server 8000
Then open http://localhost:8000.

Project files:
index.html - Page structure and typing controls.
style.css - Layout, colors, and character feedback styles.
script.js - Passage generation, timer, typing feedback, and score calculations.
