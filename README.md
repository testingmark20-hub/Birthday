# Pink & Cream Scrapbook Birthday Website

An interactive, multi-page scrapbook-style birthday wishing website with a pink & cream polka-dot aesthetic.

## How to Customize

1. **Edit Text, Names & Dates**:
   Open `config.js` in any text editor and update:
   - `recipientName`, `senderName`, `birthdayDate`
   - `cover` badge & caption
   - `letter` paragraphs & signature
   - `scrapbook` quote & journal message

2. **Add Your Own Photos**:
   Drop your `.jpg` / `.png` photos into `assets/photos/` with these names (or update the paths in `config.js`):
   - `hero.jpg` (Cover polaroid)
   - `letter-1.jpg`, `letter-2.jpg` (Letter page polaroids)
   - `strip-1.jpg`, `strip-2.jpg`, `strip-3.jpg` (Flowers page filmstrip)
   - `scrap-1.jpg`, `scrap-2.jpg`, `scrap-3.jpg` (Scrapbook journal collage)

3. **Optional Background Song**:
   Put an `.mp3` file in `assets/` (e.g. `assets/song.mp3`) and set `music.audioUrl: "assets/song.mp3"` in `config.js`. If left blank, it plays a built-in music-box birthday melody!

## How to Preview & Share
- Double-click `index.html` to open locally in any browser, or run a local server.
- To share online, drag and drop the entire `D:\birthday` folder into Netlify Drop, Cloudflare Pages, Vercel, or GitHub Pages.
