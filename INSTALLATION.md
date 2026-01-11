# Installation Guide

## Prerequisites

- macOS Big Sur (11.0) or later
- Safari 14.0 or later
- Developer mode enabled in Safari

## Step-by-Step Installation

### 1. Enable Safari Developer Mode

1. Open Safari
2. Go to `Safari > Preferences` (or press `⌘,`)
3. Click the "Advanced" tab
4. Check the box "Show Develop menu in menu bar"

### 2. Prepare the Extension

1. Download or clone this repository
2. Make sure the `ReaderExtension.safariextension` folder is intact
3. **Important**: Create proper icon files:
   - You need to create a `icon-48.png` file (48x48 pixels)
   - Place it in the `ReaderExtension.safariextension` folder
   - Use the provided SVG in `resources/icons/` as a template

### 3. Install the Extension

#### Option A: Using Extension Builder (Recommended)

1. In Safari, click `Develop > Show Extension Builder` from the menu bar
2. Click the `+` button in the bottom-left corner
3. Select "Add Extension..."
4. Navigate to this repository and select the `ReaderExtension.safariextension` folder
5. Click "Select"
6. The extension should now appear in the Extension Builder
7. Click "Install" to install it
8. Click "Allow" when Safari asks for permission

#### Option B: Converting to .safariextz (Advanced)

1. Open Extension Builder
2. Load your extension
3. Click "Build Package..."
4. Save the .safariextz file
5. Double-click the .safariextz file to install

### 4. Enable the Extension

1. Go to `Safari > Preferences > Extensions`
2. Find "Reader" in the list
3. Check the box to enable it
4. Grant necessary permissions when prompted

### 5. Verify Installation

1. Look for the Reader icon in Safari's toolbar
2. If you don't see it, right-click the toolbar and select "Customize Toolbar"
3. Drag the Reader icon to your toolbar
4. Click the icon to verify it works

## Granting Permissions

The extension needs permission to:

- **Access webpage content**: To extract and save articles
- **Store data locally**: To save your reading list

When you first use the extension, Safari will ask you to grant these permissions. Click "Always Allow" for the best experience.

## Troubleshooting

### Extension Not Showing Up

- Make sure developer mode is enabled
- Verify the `Info.plist` file exists in the extension folder
- Check Safari Console for any errors

### Icon Not Displaying

- Ensure `icon-48.png` exists in the extension folder
- The icon must be in PNG format, not SVG
- Try using an online SVG to PNG converter for the provided icon template

### Permission Denied Errors

- Go to `Safari > Preferences > Websites > Reader`
- Change permission to "Allow" for all websites

### Extension Not Working

1. Reload the extension in Extension Builder
2. Reinstall the extension
3. Restart Safari
4. Check Safari's Web Inspector console for errors

## Creating Icons

The extension requires an icon file. You can:

1. **Use the SVG template**: Convert `resources/icons/icon-48.svg` to PNG
2. **Create your own**: Design a 48x48px PNG icon
3. **Use an online tool**: [Favicon Generator](https://favicon.io/) or similar

Quick icon conversion using ImageMagick (if installed):
```bash
cd resources/icons
convert icon-48.svg -resize 48x48 ../../ReaderExtension.safariextension/icon-48.png
```

Or use Preview.app on macOS:
1. Open `icon-48.svg` in Preview
2. File > Export
3. Format: PNG
4. Resolution: 48x48
5. Save as `icon-48.png` in the extension folder

## Updating the Extension

1. Make your changes to the extension files
2. In Extension Builder, click "Reload" button
3. The extension will update automatically

## Uninstalling

1. Go to `Safari > Preferences > Extensions`
2. Select "Reader"
3. Click "Uninstall"

Or:

1. Open Extension Builder
2. Select the Reader extension
3. Click the `-` button
4. Confirm removal

## Additional Notes

### For iOS (Limited Support)

Safari extensions on iOS have limited functionality. The desktop version works best.

### For Development

- Keep Extension Builder open while developing
- Use the "Inspect" button to debug
- Check Console for errors
- Reload after making changes

### Privacy

All data is stored locally. No information is sent to external servers.

## Need Help?

If you encounter issues:

1. Check the troubleshooting section above
2. Look for error messages in Safari's console
3. Verify all files are in the correct locations
4. Ensure you're using a compatible Safari version

## Next Steps

After installation, see [README.md](README.md) for usage instructions.
