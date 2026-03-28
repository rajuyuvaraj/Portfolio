Plan: Circular Gallery Integration
TL;DR - The large React-based CircularGallery WebGL component provided earlier will be converted to a vanilla JS module. We'll patch Landing page..html to clean duplicate tags, remove the static project grid, and insert a canvas wrapper.

Steps

1. Generate the circular-gallery.mjs ES module file containing the ogl library definitions and logic loops.
2. Patch Landing page..html to remove the 4 static project cards and inject the #circular-gallery-container placeholder.
3. Fix the malformed </body></html> duplicates currently present in the HTML file's script tags.
4. Append <script type="module" src="./circular-gallery.mjs"></script> to initialize the gallery.

Relevant files
- d:\project\Portfolio Portfolio\circular-gallery.mjs — Will be created to house the vanilla WebGL logic.
- d:\project\Portfolio Portfolio\Landing page..html — Will be modified to integrate the gallery and clean up structure.

Verification
- You run the provided Python script locally.
- We verify the webpage parses correctly and the WebGL canvas renders over a live server.
