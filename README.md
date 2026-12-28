# Type Master

Type Master is a lightweight typing test that helps you practice and measure your speed and accuracy. Each test lasts 30 seconds and runs entirely in your browser.

## Features

- A fresh set of random words every time
- Immediate feedback for correct and incorrect characters
- A 30-second timer
- Live WPM and accuracy updates
- A reset button and an `Escape` shortcut
- A responsive, easy-to-use interface

## Getting Started

You do not need to install any packages or build tools.

1. Download or clone this repository.
2. Open `index.html` in a web browser.

You can also run it with a local web server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Usage

1. Select the text field or begin typing to start the timer.
2. Type the words displayed on the screen.
3. Green characters are correct, while red characters need correction.
4. Watch your WPM and accuracy update as you type.
5. Use **Reset** or press `Escape` to begin again.

## Files

- `index.html` - Builds the page and adds the interface elements
- `style.css` - Handles the layout, colors, and character states
- `script.js` - Generates the test and manages the timer, typing, and results
