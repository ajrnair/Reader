# Reader - Safari Extension

A beautiful Safari extension for saving and reading web articles in a clean, distraction-free format. Inspired by Substack's elegant reading experience.

## Features

- **One-Click Save**: Click the toolbar icon to save any webpage for later reading
- **Clean Reader View**: Automatically extracts and formats article content, removing ads and distractions
- **Smart Auto-Tagging**: Articles are automatically tagged by topic for easy organization
- **Powerful Search**: Search your saved articles by text or tags
- **Tag Browsing**: Browse your collection by topic tags
- **Beautiful Interface**: Modern, Substack-inspired design for comfortable reading
- **Reading Time**: Estimated reading time for each article
- **Offline Access**: All articles saved locally for offline reading

## Installation

### Method 1: Safari Extension Builder (Recommended for macOS)

1. Open Safari and go to `Safari > Preferences > Extensions`
2. Enable "Developer" mode in Safari preferences
3. Click "+" button and select the `ReaderExtension.safariextension` folder
4. Enable the Reader extension

### Method 2: Manual Installation

1. Open Safari
2. Go to `Safari > Preferences > Advanced`
3. Check "Show Develop menu in menu bar"
4. In the Develop menu, select "Show Extension Builder"
5. Click "+" and select "Add Extension"
6. Navigate to and select the `ReaderExtension.safariextension` folder
7. Click "Install"

## Usage

### Saving Articles

1. Navigate to any article or webpage you want to save
2. Click the Reader icon in Safari's toolbar
3. Click "Save This Page"
4. The article will be automatically extracted, cleaned, and tagged

### Reading Articles

1. Click the Reader icon in Safari's toolbar
2. Click "Open Reader" or navigate to the Reader extension
3. Browse your saved articles in the sidebar
4. Click any article to read it in the beautiful reader view

### Searching

1. Use the search box at the top of the sidebar
2. Search by title, content, or tags
3. Results update in real-time as you type

### Browsing by Tags

1. Click the "Browse by Tag" tab in the sidebar
2. Click any tag to see all articles with that tag
3. Tags show the number of articles in each category

### Managing Articles

- **Delete**: Click the "Delete" button while reading an article
- **View Original**: Click "View Original Article" to open the source webpage

## How It Works

### Content Extraction

The extension uses intelligent content extraction to identify the main article content:

1. Looks for standard HTML5 article elements
2. Identifies common article containers (`.article-body`, `[role="main"]`, etc.)
3. Removes ads, navigation, and other distractions
4. Preserves images, formatting, and essential styling

### Auto-Tagging

Articles are automatically tagged using:

- **Category Detection**: Identifies topics like Technology, Business, Science, etc.
- **Keyword Extraction**: Pulls out important terms and names
- **Smart Categorization**: Up to 5 relevant tags per article

### Storage

- Articles are stored locally using Safari's localStorage
- No data is sent to external servers
- Your reading list stays private and secure

## Technical Details

### Project Structure

```
Reader/
├── ReaderExtension.safariextension/
│   ├── Info.plist              # Extension manifest
│   ├── background.html         # Background page
│   ├── background.js           # Background script
│   ├── content.js              # Content extraction script
│   ├── storage.js              # Local storage manager
│   ├── tagger.js               # Auto-tagging system
│   ├── popup.html              # Toolbar popup
│   ├── popup.js                # Popup logic
│   ├── reader.html             # Main reader app
│   ├── reader.js               # Reader app logic
│   └── reader-styles.css       # Reader styling
└── resources/
    └── icons/                  # Extension icons
```

### Technologies Used

- **Safari Extension API**: For browser integration
- **JavaScript (ES6+)**: Core functionality
- **HTML5/CSS3**: User interface
- **LocalStorage**: Article persistence

## Customization

### Adding Custom Tag Categories

Edit `tagger.js` to add your own tag categories:

```javascript
this.tagCategories = {
    'Your Category': ['keyword1', 'keyword2', 'keyword3'],
    // ... more categories
};
```

### Styling

Modify `reader-styles.css` to customize:

- Colors and fonts
- Layout and spacing
- Article typography
- Responsive breakpoints

### Storage Limits

By default, the extension stores up to 100 most recent articles if storage quota is exceeded. Modify this in `storage.js`:

```javascript
const reduced = articles.slice(-100); // Change 100 to your preferred limit
```

## Troubleshooting

### Articles Not Saving

- Check that the extension has permission to access the webpage
- Some websites may block content extraction
- Try refreshing the page and saving again

### Content Not Displaying Correctly

- The extension works best with standard article formats
- Complex JavaScript-rendered content may not extract properly
- Try using the "View Original Article" link

### Storage Issues

- Clear old articles to free up space
- Export your articles as backup
- Check Safari's storage settings

## Privacy

- All data stored locally in Safari
- No analytics or tracking
- No data sent to external servers
- Your reading list is completely private

## Browser Compatibility

- Safari 14.0 or later (macOS Big Sur and later)
- Safari on iOS 15.0 or later (with limitations)

## Future Enhancements

- [ ] Export to PDF/Markdown
- [ ] Custom themes (dark mode, sepia, etc.)
- [ ] Reading statistics
- [ ] Highlights and annotations
- [ ] iCloud sync across devices
- [ ] Share to other apps
- [ ] Custom collections/folders

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## License

See LICENSE file for details.

## Credits

Developed with ❤️ for better reading experiences.

Inspired by:
- Substack's clean reading interface
- Pocket's save-for-later functionality
- Instapaper's simplicity
