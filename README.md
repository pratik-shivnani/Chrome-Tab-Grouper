# Smart Tab Grouper - Chrome Extension

A Chrome extension that automatically organizes your tabs into groups based on domain names or page headings.

## Features

- **Auto-grouping**: Automatically groups tabs as you browse
- **Two grouping modes**:
  - **Domain**: Groups tabs by their domain (e.g., all GitHub tabs together)
  - **Page Heading**: Groups tabs by their H1 heading or page title
- **Manual controls**: Group all tabs or ungroup all with one click
- **Customizable**: Toggle auto-grouping and configure behavior
- **Color-coded**: Each group gets a unique color for easy identification

## Installation

### From Source

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right
4. Click "Load unpacked"
5. Select the extension directory

### Creating Icons (Optional)

If the icons folder is empty, you have two options:

**Option 1: Use Node.js (requires canvas package)**
```bash
npm install canvas
node generate-icons.js
```

**Option 2: Use the HTML generator**
1. Open `create-icons.html` in your browser
2. The icons will download automatically
3. Move them to the `icons/` folder and rename them:
   - `icon16.png`
   - `icon48.png`
   - `icon128.png`

**Option 3: Create manually**
Create three PNG files (16x16, 48x48, 128x128) and place them in the `icons/` folder.

## Usage

### Basic Usage

1. Click the extension icon in your Chrome toolbar
2. Toggle "Auto-group tabs" on/off
3. Choose grouping method: Domain or Page Heading
4. Your tabs will automatically organize as you browse

### Manual Controls

- **Group All Tabs**: Instantly group all open tabs in the current window
- **Ungroup All**: Remove all tab groups

### Settings

- **Auto-group tabs**: Enable/disable automatic grouping
- **Group by**: Choose between Domain or Page Heading
- **Ignore new tab pages**: Skip grouping for blank/new tab pages

## How It Works

### Domain Grouping
- Extracts the domain from each tab's URL
- Creates a group for each unique domain
- Automatically adds new tabs to their domain's group

### Heading Grouping
- Extracts the H1 heading or page title from each page
- Groups tabs with similar headings together
- Useful for project-based or topic-based organization

## Permissions

- **tabs**: Read tab information (URL, title)
- **tabGroups**: Create and manage tab groups
- **storage**: Save your preferences
- **host_permissions**: Access page content to extract headings

## Development

### File Structure

```
├── manifest.json       # Extension configuration
├── background.js       # Service worker for tab management
├── content.js          # Content script for extracting headings
├── popup.html          # Extension popup UI
├── popup.css           # Popup styling
├── popup.js            # Popup logic
├── icons/              # Extension icons
└── README.md           # This file
```

### Key Components

- **background.js**: Handles tab events, grouping logic, and storage
- **content.js**: Runs on web pages to extract H1 headings
- **popup.js**: Manages settings and user interactions

## Troubleshooting

**Tabs not grouping automatically?**
- Check that "Auto-group tabs" is enabled
- Verify the extension has necessary permissions
- Try clicking "Group All Tabs" manually

**Headings not working?**
- Some pages may not have H1 tags
- Falls back to page title if no H1 found
- Try switching to "Domain" mode

**Groups have wrong colors?**
- Colors are assigned automatically
- Ungroup and regroup to reassign colors

## Future Enhancements

- Custom grouping rules
- Regex-based URL matching
- Group templates
- Export/import group configurations
- Keyboard shortcuts

## License

MIT License - Feel free to modify and distribute

## Contributing

Contributions welcome! Please feel free to submit issues or pull requests.
