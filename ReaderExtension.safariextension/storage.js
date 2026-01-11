// Article storage using localStorage

class ArticleStorage {
    constructor() {
        this.storageKey = 'reader_articles';
        this.tagsKey = 'reader_tags';
    }

    async getAllArticles() {
        const articles = this.getArticlesFromStorage();
        return articles.sort((a, b) => new Date(b.savedDate) - new Date(a.savedDate));
    }

    async saveArticle(article) {
        const articles = this.getArticlesFromStorage();

        // Check if article already exists (by URL)
        const existingIndex = articles.findIndex(a => a.url === article.url);

        if (existingIndex !== -1) {
            // Update existing article
            articles[existingIndex] = { ...articles[existingIndex], ...article };
        } else {
            // Add new article
            articles.push(article);
        }

        this.saveArticlesToStorage(articles);
        this.updateTagsIndex(article.tags);

        return article;
    }

    async getArticle(id) {
        const articles = this.getArticlesFromStorage();
        return articles.find(a => a.id === id);
    }

    async deleteArticle(id) {
        const articles = this.getArticlesFromStorage();
        const filtered = articles.filter(a => a.id !== id);
        this.saveArticlesToStorage(filtered);
        this.rebuildTagsIndex(filtered);
    }

    async searchArticles(query) {
        const articles = this.getArticlesFromStorage();
        const lowerQuery = query.toLowerCase();

        return articles.filter(article => {
            return article.title.toLowerCase().includes(lowerQuery) ||
                   article.content.toLowerCase().includes(lowerQuery) ||
                   article.excerpt.toLowerCase().includes(lowerQuery) ||
                   article.tags.some(tag => tag.toLowerCase().includes(lowerQuery));
        });
    }

    async getArticlesByTag(tag) {
        const articles = this.getArticlesFromStorage();
        return articles.filter(article =>
            article.tags.some(t => t.toLowerCase() === tag.toLowerCase())
        );
    }

    async getAllTags() {
        const tagsData = localStorage.getItem(this.tagsKey);
        if (!tagsData) return {};

        return JSON.parse(tagsData);
    }

    getArticlesFromStorage() {
        const data = localStorage.getItem(this.storageKey);
        if (!data) return [];

        try {
            return JSON.parse(data);
        } catch (e) {
            console.error('Error parsing articles:', e);
            return [];
        }
    }

    saveArticlesToStorage(articles) {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(articles));
        } catch (e) {
            console.error('Error saving articles:', e);

            // If storage quota exceeded, remove oldest articles
            if (e.name === 'QuotaExceededError') {
                const reduced = articles.slice(-100); // Keep only 100 most recent
                localStorage.setItem(this.storageKey, JSON.stringify(reduced));
            }
        }
    }

    updateTagsIndex(tags) {
        const tagsIndex = this.getAllTagsSync();

        tags.forEach(tag => {
            if (tagsIndex[tag]) {
                tagsIndex[tag]++;
            } else {
                tagsIndex[tag] = 1;
            }
        });

        localStorage.setItem(this.tagsKey, JSON.stringify(tagsIndex));
    }

    rebuildTagsIndex(articles) {
        const tagsIndex = {};

        articles.forEach(article => {
            article.tags.forEach(tag => {
                if (tagsIndex[tag]) {
                    tagsIndex[tag]++;
                } else {
                    tagsIndex[tag] = 1;
                }
            });
        });

        localStorage.setItem(this.tagsKey, JSON.stringify(tagsIndex));
    }

    getAllTagsSync() {
        const tagsData = localStorage.getItem(this.tagsKey);
        if (!tagsData) return {};

        try {
            return JSON.parse(tagsData);
        } catch (e) {
            return {};
        }
    }

    async exportArticles() {
        const articles = this.getArticlesFromStorage();
        return JSON.stringify(articles, null, 2);
    }

    async importArticles(jsonData) {
        try {
            const articles = JSON.parse(jsonData);
            const existing = this.getArticlesFromStorage();

            // Merge without duplicates
            const merged = [...existing];
            articles.forEach(article => {
                if (!merged.find(a => a.url === article.url)) {
                    merged.push(article);
                }
            });

            this.saveArticlesToStorage(merged);
            this.rebuildTagsIndex(merged);

            return true;
        } catch (e) {
            console.error('Error importing articles:', e);
            return false;
        }
    }
}
