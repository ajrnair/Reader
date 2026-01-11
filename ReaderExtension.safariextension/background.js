// Background script for Reader extension

class ReaderBackground {
    constructor() {
        this.storage = new ArticleStorage();
        this.tagger = new ArticleTagger();
        this.setupListeners();
    }

    setupListeners() {
        safari.application.addEventListener("message", this.handleMessage.bind(this), false);
        safari.application.addEventListener("command", this.handleCommand.bind(this), false);
    }

    async handleCommand(event) {
        if (event.command === "save-page") {
            // Get active tab
            const activeTab = safari.application.activeBrowserWindow.activeTab;

            // Request page content from content script
            activeTab.page.dispatchMessage("extract-content");
        }
    }

    async handleMessage(event) {
        switch(event.name) {
            case "content-extracted":
                await this.saveArticle(event.message);
                this.showNotification("Article saved successfully!");
                break;

            case "get-articles":
                const articles = await this.storage.getAllArticles();
                event.target.page.dispatchMessage("articles-data", articles);
                break;

            case "search-articles":
                const results = await this.storage.searchArticles(event.message.query);
                event.target.page.dispatchMessage("search-results", results);
                break;

            case "get-articles-by-tag":
                const tagged = await this.storage.getArticlesByTag(event.message.tag);
                event.target.page.dispatchMessage("tagged-articles", tagged);
                break;

            case "delete-article":
                await this.storage.deleteArticle(event.message.id);
                event.target.page.dispatchMessage("article-deleted", { id: event.message.id });
                break;
        }
    }

    async saveArticle(data) {
        // Auto-tag the article
        const tags = await this.tagger.generateTags(data.title, data.content, data.excerpt);

        const article = {
            id: Date.now().toString(),
            url: data.url,
            title: data.title,
            author: data.author || "Unknown",
            excerpt: data.excerpt,
            content: data.content,
            images: data.images || [],
            publishedDate: data.publishedDate || new Date().toISOString(),
            savedDate: new Date().toISOString(),
            tags: tags,
            readingTime: this.calculateReadingTime(data.content)
        };

        await this.storage.saveArticle(article);
    }

    calculateReadingTime(content) {
        const wordsPerMinute = 200;
        const textContent = content.replace(/<[^>]*>/g, '');
        const wordCount = textContent.split(/\s+/).length;
        return Math.ceil(wordCount / wordsPerMinute);
    }

    showNotification(message) {
        // Show a notification to the user
        const activeTab = safari.application.activeBrowserWindow.activeTab;
        if (activeTab) {
            activeTab.page.dispatchMessage("show-notification", { message });
        }
    }

    openReaderApp() {
        // Open the reader app in a new tab
        const readerURL = safari.extension.baseURI + "reader.html";
        safari.application.activeBrowserWindow.openTab().url = readerURL;
    }
}

// Initialize background script
const readerBackground = new ReaderBackground();
