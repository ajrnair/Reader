# Reader Extension - Features Overview

## Core Features

### 1. One-Click Article Saving

**How it works:**
- Click the Reader icon in Safari's toolbar
- The extension automatically extracts the main content from the webpage
- Article is cleaned, formatted, and saved to your local library

**Supported content:**
- Blog posts and articles
- News articles
- Medium posts
- Documentation pages
- Most text-based web content

**What gets saved:**
- Title
- Author (if available)
- Main content with formatting
- Images within the article
- Publication date
- Reading time estimate
- Automatically generated tags

### 2. Beautiful Reader View

**Substack-inspired design:**
- Clean, distraction-free reading interface
- Large, readable typography (20px body text)
- Optimal line length for comfortable reading
- Generous white space and margins
- Smooth scrolling experience

**Content presentation:**
- Preserved formatting (headings, bold, italic)
- Inline images with proper sizing
- Blockquotes and lists
- Code blocks with syntax highlighting
- Hyperlinks maintained
- Responsive design for all screen sizes

### 3. Intelligent Auto-Tagging

**Automatic categorization:**
The extension analyzes each article and assigns relevant tags based on:

**Topic Categories:**
- Technology (programming, AI, web development)
- Business (startups, entrepreneurship, finance)
- Science (research, medicine, space)
- Politics (government, elections, policy)
- Sports (football, basketball, etc.)
- Entertainment (movies, music, TV)
- Design (UX/UI, graphics)
- Education (learning, courses)
- Travel (destinations, tourism)
- Food (recipes, restaurants)
- Culture (art, history, literature)
- Productivity (workflows, time management)
- Career (jobs, interviews, remote work)
- Cryptocurrency (Bitcoin, blockchain)
- Gaming (video games, esports)

**Keyword extraction:**
- Extracts capitalized terms (likely proper nouns)
- Identifies quoted phrases
- Filters out common words
- Normalizes tags to prevent duplicates

**Tag limits:**
- Maximum 5 tags per article
- Falls back to "Article" if no tags detected

### 4. Powerful Search

**Search capabilities:**
- **Full-text search**: Searches titles, content, and excerpts
- **Tag search**: Find articles by their tags
- **Real-time results**: Updates as you type
- **Case-insensitive**: Matches regardless of capitalization

**Search in:**
- Article titles
- Full article content
- Excerpts and descriptions
- All associated tags

### 5. Tag Browsing

**Browse your library by topic:**
- View all tags with article counts
- Tags sorted by frequency (most used first)
- Click any tag to filter articles
- Quick overview of your reading interests

**Tag display:**
- Shows number of articles per tag
- Visual indicators for active tag
- Easy switching between tags
- Return to all articles with one click

### 6. Article Management

**Organization:**
- Articles sorted by save date (newest first)
- Quick access to recent saves
- Preview excerpts in article list
- See reading time at a glance

**Actions:**
- Delete unwanted articles
- View original source URL
- Read saved date
- See auto-generated tags

### 7. Reading Time Estimation

**Smart calculation:**
- Based on 200 words per minute average
- Calculated from actual content (excluding HTML)
- Displayed in article list and detail view
- Helps you plan your reading sessions

### 8. Offline Access

**Local storage:**
- All articles saved to Safari's localStorage
- No internet required to read saved articles
- Articles available immediately
- Private and secure

### 9. Clean Content Extraction

**Intelligent extraction:**
The extension uses multiple strategies to find article content:

1. **HTML5 semantic elements** (`<article>`, `<main>`)
2. **Common article selectors** (`.article-body`, `.post-content`, `.entry-content`)
3. **Schema.org markup** (`[itemprop="articleBody"]`)
4. **Fallback detection** (largest text blocks)

**Removal of:**
- Advertisements
- Navigation menus
- Sidebars
- Social sharing buttons
- Comments sections
- Footer content
- Scripts and trackers

**Preservation of:**
- Article text and formatting
- Images and captions
- Headings and subheadings
- Lists and blockquotes
- Code snippets
- Internal article links

### 10. Metadata Extraction

**Automatically captures:**
- **Title**: From `<h1>`, Open Graph, or `<title>` tags
- **Author**: From meta tags, bylines, or author elements
- **Published date**: From `<time>` tags or meta properties
- **Description**: From meta descriptions or generated from content
- **Images**: Relevant article images (excluding icons/logos)

## User Interface Features

### Sidebar Navigation

**Two-panel layout:**
- Left sidebar: Article list and navigation
- Right panel: Article reading view
- Resizable and responsive

**Navigation tabs:**
- "All Articles": View your entire library
- "Browse by Tag": Filter by topics

**Search bar:**
- Prominent position at top
- Instant search results
- Clear visual feedback

### Article List Items

**Each article shows:**
- Title (max 2 lines)
- Excerpt (max 2 lines)
- Save date (relative: "Today", "2 days ago", etc.)
- Reading time
- Up to 3 tags

**Visual states:**
- Hover effect for better UX
- Active state for selected article
- Clean card design

### Reading View

**Layout:**
- Maximum 720px width for optimal reading
- Centered content
- Generous padding (48px vertical, 32px horizontal)

**Header section:**
- Large title (42px)
- Author and date information
- Reading time estimate
- All article tags

**Content area:**
- 20px body text
- 1.8 line height for readability
- Proper heading hierarchy
- Image optimization

**Footer:**
- Link to original article
- Opens in new tab

### Responsive Design

**Desktop (1024px+):**
- Full two-panel layout
- 360px sidebar width
- Optimal reading width

**Tablet (768px-1024px):**
- Narrower sidebar (300px)
- Adjusted padding
- Maintained readability

**Mobile (<768px):**
- Vertical stack layout
- Sidebar at top (40% height)
- Full-width article view

## Privacy & Security Features

**Local-only storage:**
- No external servers
- No data transmission
- No analytics or tracking
- Complete privacy

**Permissions:**
- Only accesses pages when you click save
- Can't access password fields or sensitive inputs
- Transparent permission requests

## Performance Features

**Optimized storage:**
- Automatic cleanup when quota exceeded
- Keeps 100 most recent articles
- Efficient JSON storage
- Fast search algorithms

**Smooth animations:**
- Fade-in effects for article view
- Smooth transitions between views
- No janky scrolling
- Responsive interactions

## Planned Features (Roadmap)

Future enhancements we're considering:

1. **Export Options**
   - PDF export
   - Markdown export
   - HTML export
   - Bulk export

2. **Reading Experience**
   - Dark mode
   - Sepia theme
   - Font size controls
   - Font family options
   - Line height adjustment

3. **Organization**
   - Custom folders/collections
   - Manual tagging
   - Favorites/starred articles
   - Archive feature

4. **Annotations**
   - Highlights
   - Notes
   - Bookmarks within articles

5. **Sync & Sharing**
   - iCloud sync across devices
   - Export to Evernote/Notion
   - Share articles
   - Reading lists collaboration

6. **Statistics**
   - Reading statistics
   - Time spent reading
   - Articles per topic
   - Reading streaks

7. **Advanced Features**
   - Text-to-speech
   - Translation
   - Related articles
   - Reading recommendations

8. **Integration**
   - Keyboard shortcuts
   - Quick save with keyboard
   - Context menu integration
   - Share sheet support

## Technical Capabilities

**Browser integration:**
- Safari Extension API
- Content scripts
- Background pages
- LocalStorage API

**Content processing:**
- HTML parsing and cleaning
- Text extraction
- Metadata detection
- Image optimization

**Performance:**
- Fast search (O(n) complexity)
- Efficient rendering
- Minimal memory footprint
- Quick startup time

## Limitations

**Current limitations:**
- Storage limited by Safari's localStorage quota
- No sync between devices (planned)
- Single-user (no multi-account)
- Desktop-focused (iOS limited)
- English-language tagging (other languages planned)

**Content extraction challenges:**
- JavaScript-heavy sites may not extract well
- Some paywalled content may be incomplete
- Dynamic content might not save fully
- PDF extraction not supported (yet)

## Browser Support

**Supported:**
- Safari 14.0+ on macOS Big Sur and later
- Safari 15.0+ on iOS (with limitations)

**Not supported:**
- Chrome, Firefox, Edge (different extension API)
- Older Safari versions
- Safari Technology Preview (untested)
