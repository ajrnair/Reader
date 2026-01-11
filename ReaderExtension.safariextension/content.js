// Content script for extracting article content

class ContentExtractor {
    constructor() {
        this.setupListeners();
    }

    setupListeners() {
        safari.self.addEventListener("message", this.handleMessage.bind(this), false);
    }

    handleMessage(event) {
        if (event.name === "extract-content") {
            const content = this.extractContent();
            safari.self.tab.dispatchMessage("content-extracted", content);
        } else if (event.name === "show-notification") {
            this.showNotification(event.message.message);
        }
    }

    extractContent() {
        // Try multiple extraction methods
        let content = this.tryReadability();

        if (!content) {
            content = this.tryArticleTag();
        }

        if (!content) {
            content = this.tryMainContent();
        }

        return {
            url: window.location.href,
            title: this.extractTitle(),
            author: this.extractAuthor(),
            excerpt: this.extractExcerpt(content),
            content: content,
            images: this.extractImages(content),
            publishedDate: this.extractPublishedDate()
        };
    }

    tryReadability() {
        // Look for article-like content
        const article = document.querySelector('article');
        if (article) {
            return this.cleanHTML(article.innerHTML);
        }

        // Try main content area
        const main = document.querySelector('main');
        if (main) {
            return this.cleanHTML(main.innerHTML);
        }

        // Try role="main"
        const roleMain = document.querySelector('[role="main"]');
        if (roleMain) {
            return this.cleanHTML(roleMain.innerHTML);
        }

        return null;
    }

    tryArticleTag() {
        const articleElement = document.querySelector('article, [itemprop="articleBody"], .article-body, .post-content, .entry-content');
        if (articleElement) {
            return this.cleanHTML(articleElement.innerHTML);
        }
        return null;
    }

    tryMainContent() {
        // Fallback: get the largest text block
        const textBlocks = document.querySelectorAll('p');
        let content = '';
        textBlocks.forEach(p => {
            if (p.textContent.length > 100) {
                content += p.outerHTML;
            }
        });
        return this.cleanHTML(content);
    }

    extractTitle() {
        // Try multiple sources for title
        let title = document.querySelector('h1')?.textContent ||
                   document.querySelector('[property="og:title"]')?.content ||
                   document.querySelector('meta[name="twitter:title"]')?.content ||
                   document.title;

        return title.trim();
    }

    extractAuthor() {
        const authorMeta = document.querySelector('meta[name="author"]')?.content ||
                          document.querySelector('[rel="author"]')?.textContent ||
                          document.querySelector('.author')?.textContent ||
                          document.querySelector('[itemprop="author"]')?.textContent;

        return authorMeta ? authorMeta.trim() : null;
    }

    extractExcerpt(content) {
        const metaDescription = document.querySelector('meta[name="description"]')?.content ||
                               document.querySelector('[property="og:description"]')?.content;

        if (metaDescription) {
            return metaDescription.trim();
        }

        // Generate from content
        const text = content.replace(/<[^>]*>/g, '').trim();
        return text.substring(0, 300) + (text.length > 300 ? '...' : '');
    }

    extractImages(content) {
        const images = [];
        const imgTags = document.querySelectorAll('article img, main img, .article-body img');

        imgTags.forEach(img => {
            const src = img.src || img.dataset.src;
            if (src && !src.includes('icon') && !src.includes('logo')) {
                images.push({
                    src: src,
                    alt: img.alt || '',
                    width: img.width,
                    height: img.height
                });
            }
        });

        return images.slice(0, 10); // Limit to 10 images
    }

    extractPublishedDate() {
        const dateElement = document.querySelector('time')?.getAttribute('datetime') ||
                           document.querySelector('[property="article:published_time"]')?.content ||
                           document.querySelector('meta[name="date"]')?.content;

        return dateElement || null;
    }

    cleanHTML(html) {
        // Remove unwanted elements
        const temp = document.createElement('div');
        temp.innerHTML = html;

        // Remove scripts, styles, ads, etc.
        const unwanted = temp.querySelectorAll('script, style, iframe, .ad, .advertisement, .social-share, nav, footer, aside');
        unwanted.forEach(el => el.remove());

        // Clean up attributes
        const allElements = temp.querySelectorAll('*');
        allElements.forEach(el => {
            // Keep only essential attributes
            const keepAttrs = ['href', 'src', 'alt', 'title'];
            const attrs = Array.from(el.attributes);
            attrs.forEach(attr => {
                if (!keepAttrs.includes(attr.name)) {
                    el.removeAttribute(attr.name);
                }
            });
        });

        return temp.innerHTML;
    }

    showNotification(message) {
        // Create a simple notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #4CAF50;
            color: white;
            padding: 16px 24px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 999999;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            font-size: 14px;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.transition = 'opacity 0.3s';
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Initialize content extractor
const extractor = new ContentExtractor();
