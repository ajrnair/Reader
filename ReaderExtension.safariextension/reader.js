// Reader app main JavaScript

class ReaderApp {
    constructor() {
        this.storage = new ArticleStorage();
        this.currentArticle = null;
        this.currentView = 'all';
        this.selectedTag = null;
        this.articles = [];
        this.filteredArticles = [];

        this.init();
    }

    async init() {
        this.setupElements();
        this.setupEventListeners();
        await this.loadArticles();
        this.render();
    }

    setupElements() {
        // Navigation
        this.navTabs = document.querySelectorAll('.nav-tab');
        this.allArticlesView = document.getElementById('allArticlesView');
        this.tagsView = document.getElementById('tagsView');

        // Lists
        this.articlesList = document.getElementById('articlesList');
        this.tagsList = document.getElementById('tagsList');
        this.taggedArticlesList = document.getElementById('taggedArticlesList');

        // Search
        this.searchInput = document.getElementById('searchInput');

        // Article view
        this.emptyState = document.getElementById('emptyState');
        this.articleView = document.getElementById('articleView');
        this.backBtn = document.getElementById('backBtn');
        this.deleteBtn = document.getElementById('deleteBtn');

        // Article content
        this.articleTitle = document.getElementById('articleTitle');
        this.articleAuthor = document.getElementById('articleAuthor');
        this.articleDate = document.getElementById('articleDate');
        this.articleReadingTime = document.getElementById('articleReadingTime');
        this.articleTags = document.getElementById('articleTags');
        this.articleContent = document.getElementById('articleContent');
        this.articleOriginalLink = document.getElementById('articleOriginalLink');
    }

    setupEventListeners() {
        // Navigation tabs
        this.navTabs.forEach(tab => {
            tab.addEventListener('click', () => this.switchView(tab.dataset.view));
        });

        // Search
        this.searchInput.addEventListener('input', (e) => this.handleSearch(e.target.value));

        // Back button
        this.backBtn.addEventListener('click', () => this.showArticlesList());

        // Delete button
        this.deleteBtn.addEventListener('click', () => this.deleteCurrentArticle());
    }

    async loadArticles() {
        this.articles = await this.storage.getAllArticles();
        this.filteredArticles = [...this.articles];
    }

    async loadTags() {
        return await this.storage.getAllTags();
    }

    switchView(view) {
        this.currentView = view;

        // Update nav tabs
        this.navTabs.forEach(tab => {
            tab.classList.toggle('active', tab.dataset.view === view);
        });

        // Update views
        this.allArticlesView.classList.toggle('active', view === 'all');
        this.tagsView.classList.toggle('active', view === 'tags');

        if (view === 'tags') {
            this.renderTags();
        }

        this.showArticlesList();
    }

    async handleSearch(query) {
        if (!query.trim()) {
            this.filteredArticles = [...this.articles];
        } else {
            this.filteredArticles = await this.storage.searchArticles(query);
        }

        this.renderArticlesList();
    }

    render() {
        if (this.articles.length === 0) {
            this.showEmptyState();
        } else {
            this.renderArticlesList();
        }
    }

    showEmptyState() {
        this.emptyState.style.display = 'flex';
        this.articleView.style.display = 'none';
    }

    showArticlesList() {
        this.currentArticle = null;
        this.emptyState.style.display = 'none';
        this.articleView.style.display = 'none';

        // Clear active states
        document.querySelectorAll('.article-item').forEach(item => {
            item.classList.remove('active');
        });
    }

    renderArticlesList() {
        this.articlesList.innerHTML = '';

        if (this.filteredArticles.length === 0) {
            this.articlesList.innerHTML = '<p style="text-align: center; color: #666; padding: 24px;">No articles found</p>';
            return;
        }

        this.filteredArticles.forEach(article => {
            const item = this.createArticleItem(article);
            this.articlesList.appendChild(item);
        });
    }

    createArticleItem(article) {
        const item = document.createElement('div');
        item.className = 'article-item';
        item.dataset.id = article.id;

        const title = document.createElement('div');
        title.className = 'article-item-title';
        title.textContent = article.title;

        const excerpt = document.createElement('div');
        excerpt.className = 'article-item-excerpt';
        excerpt.textContent = article.excerpt;

        const meta = document.createElement('div');
        meta.className = 'article-item-meta';

        const date = new Date(article.savedDate);
        const formattedDate = this.formatDate(date);

        meta.innerHTML = `
            <span>${formattedDate}</span>
            <span class="separator">•</span>
            <span>${article.readingTime} min read</span>
        `;

        const tags = document.createElement('div');
        tags.className = 'article-item-tags';
        article.tags.slice(0, 3).forEach(tag => {
            const badge = document.createElement('span');
            badge.className = 'tag-badge';
            badge.textContent = tag;
            tags.appendChild(badge);
        });

        item.appendChild(title);
        item.appendChild(excerpt);
        item.appendChild(meta);
        if (article.tags.length > 0) {
            item.appendChild(tags);
        }

        item.addEventListener('click', () => this.showArticle(article));

        return item;
    }

    async renderTags() {
        const tags = await this.loadTags();
        this.tagsList.innerHTML = '';

        const tagEntries = Object.entries(tags).sort((a, b) => b[1] - a[1]);

        if (tagEntries.length === 0) {
            this.tagsList.innerHTML = '<p style="text-align: center; color: #666; padding: 24px;">No tags yet</p>';
            return;
        }

        tagEntries.forEach(([tag, count]) => {
            const item = document.createElement('button');
            item.className = 'tag-item';
            item.innerHTML = `
                <span>${tag}</span>
                <span class="tag-count">${count}</span>
            `;

            item.addEventListener('click', () => this.filterByTag(tag, item));

            this.tagsList.appendChild(item);
        });
    }

    async filterByTag(tag, element) {
        this.selectedTag = tag;

        // Update active state
        document.querySelectorAll('.tag-item').forEach(item => {
            item.classList.remove('active');
        });
        element.classList.add('active');

        // Load articles with this tag
        const articles = await this.storage.getArticlesByTag(tag);
        this.renderTaggedArticles(articles);
    }

    renderTaggedArticles(articles) {
        this.taggedArticlesList.innerHTML = '';

        if (articles.length === 0) {
            this.taggedArticlesList.innerHTML = '<p style="text-align: center; color: #666; padding: 24px;">No articles with this tag</p>';
            return;
        }

        articles.forEach(article => {
            const item = this.createArticleItem(article);
            this.taggedArticlesList.appendChild(item);
        });
    }

    showArticle(article) {
        this.currentArticle = article;

        // Update active state
        document.querySelectorAll('.article-item').forEach(item => {
            item.classList.toggle('active', item.dataset.id === article.id);
        });

        // Hide empty state
        this.emptyState.style.display = 'none';

        // Show article view
        this.articleView.style.display = 'block';

        // Populate article content
        this.articleTitle.textContent = article.title;
        this.articleAuthor.textContent = article.author;

        const date = new Date(article.publishedDate || article.savedDate);
        this.articleDate.textContent = this.formatDate(date);
        this.articleReadingTime.textContent = `${article.readingTime} min read`;

        // Render tags
        this.articleTags.innerHTML = '';
        article.tags.forEach(tag => {
            const badge = document.createElement('span');
            badge.className = 'article-tag';
            badge.textContent = tag;
            this.articleTags.appendChild(badge);
        });

        // Render content
        this.articleContent.innerHTML = article.content;

        // Set original link
        this.articleOriginalLink.href = article.url;

        // Scroll to top
        this.articleView.scrollTop = 0;
    }

    async deleteCurrentArticle() {
        if (!this.currentArticle) return;

        if (confirm('Are you sure you want to delete this article?')) {
            await this.storage.deleteArticle(this.currentArticle.id);

            // Reload articles
            await this.loadArticles();

            // Show articles list
            this.showArticlesList();
            this.render();

            // If in tags view, refresh tags
            if (this.currentView === 'tags') {
                this.renderTags();
            }
        }
    }

    formatDate(date) {
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0) {
            return 'Today';
        } else if (diffDays === 1) {
            return 'Yesterday';
        } else if (diffDays < 7) {
            return `${diffDays} days ago`;
        } else if (diffDays < 30) {
            const weeks = Math.floor(diffDays / 7);
            return `${weeks} week${weeks > 1 ? 's' : ''} ago`;
        } else if (diffDays < 365) {
            const months = Math.floor(diffDays / 30);
            return `${months} month${months > 1 ? 's' : ''} ago`;
        } else {
            return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
        }
    }
}

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    new ReaderApp();
});
