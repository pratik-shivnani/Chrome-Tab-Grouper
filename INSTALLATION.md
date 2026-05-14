# Installation Guide

## Quick Start

### 1. Create Icons

The extension needs three icon files. Choose one method:

**Method A: Use the HTML Generator (Easiest)**
1. Open `create-icons.html` in Chrome
2. Three PNG files will download automatically
3. Move them to the `icons/` folder

**Method B: Create Simple Colored Squares**
You can create simple 16x16, 48x48, and 128x128 PNG files with any color and save them as:
- `icons/icon16.png`
- `icons/icon48.png`
- `icons/icon128.png`

### 2. Load Extension in Chrome

1. Open Chrome and go to `chrome://extensions/`
2. Enable **Developer mode** (toggle in top right)
3. Click **Load unpacked**
4. Select this project folder
5. The extension should now appear in your toolbar!

### 3. Start Using

1. Click the extension icon
2. Toggle "Auto-group tabs" ON
3. Choose grouping method (Domain or Heading)
4. Browse the web - your tabs will auto-organize!

## Features

- **Auto-group by Domain**: Groups tabs from the same website together
- **Auto-group by Heading**: Groups tabs with similar page titles/headings
- **Manual Controls**: Group all tabs or ungroup all with one click
- **Customizable Settings**: Toggle features on/off as needed

## Troubleshooting

**Extension won't load?**
- Make sure you have icon files in the `icons/` folder
- Check that all files are present (manifest.json, background.js, etc.)

**Tabs not grouping?**
- Verify "Auto-group tabs" is enabled in the popup
- Check that you granted all permissions when installing
- Try clicking "Group All Tabs" manually

**Icons missing?**
- Open `create-icons.html` in your browser to generate them
- Or create simple colored PNG files manually

## Next Steps

- Try both grouping modes to see which you prefer
- Use "Group All Tabs" to organize existing tabs
- Adjust settings to match your workflow

Enjoy your organized tabs! 🗂️
