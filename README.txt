FEBA BOBBY GEORGE — PORTFOLIO

PREVIEW LOCALLY
1. Extract the portfolio.zip file.
2. Open the portfolio folder.
3. Double-click index.html to preview it in Safari, Chrome, or another modern browser.

For a local development server, open Terminal in this folder and run:
  python3 -m http.server 8000
Then visit:
  http://localhost:8000

The site opens in dark mode by default. Use the moon icon in dark mode and sun icon in light mode in the navigation bar to switch between dark and light themes. Your choice is remembered in that browser.

Files:
- index.html   Page structure and existing copy
- style.css    Styling, responsive layout, glass effects, themes, and photo halo
- script.js    Existing motion/scroll effects and theme switch
- photo.jpg    Supplied portrait
- logo.svg     Supplied logo

The original page sections and copy have been retained. The hero portrait has been moved to the right side and given a circular, softly animated accent halo. Hovering over the portrait gently zooms the image in place; it no longer moves with the pointer.

Background animation: ribbon.js renders the animated blue WebGL2 ribbon field behind the page. It responds subtly to pointer movement and scrolling, and adapts its palette to the active light/dark theme. Browsers without WebGL2 fall back to the normal CSS background.
