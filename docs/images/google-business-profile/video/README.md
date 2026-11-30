# Shop interior video (Google Business Profile)

The GBP strip has 12 videos (data-index 0,1,2,4,7,9,11,13,15,16,17,19 on the saved search page); 11 are client cuts, 1 is the shop walk-through. That one is the same item as `../g02.jpg` (g02 is its still).

- `v-shop-interior-original.mp4`: original, 1078×1722, 12.75 s, downloaded with `<g02 url>=m37` on 2026-11-30.
- `shop-interior.gif`: true GIF, 4:5 crop, 360×450, 8 fps, 64 colours, 5.5 MB. For social, email or chat use. It is too heavy for the website (a 480 px GIF is 17 MB, because the handheld camera changes every pixel).
- Not on the website. A silent 720×900 MP4 loop (0.8 MB) was tried on About/Visit and removed on 2026-11-30 at the board's request (too heavy); the site keeps the g02 still. The MP4 settings are below in case it comes back.

Rebuild (ffmpeg): crop `crop=1078:1348:0:150`; GIF `fps=8,scale=360:-2,palettegen=max_colors=64 → paletteuse=dither=bayer:bayer_scale=4`; MP4 `scale=720:-2,fps=24 -an -crf 28 -movflags +faststart`.
