// Auto-tagging functionality

class ArticleTagger {
    constructor() {
        // Keyword-based tagging system
        this.tagCategories = {
            'Technology': ['tech', 'software', 'programming', 'code', 'developer', 'ai', 'machine learning', 'algorithm', 'computer', 'digital', 'app', 'web', 'mobile', 'cloud', 'api', 'database', 'javascript', 'python', 'react', 'vue', 'angular'],
            'Business': ['business', 'startup', 'entrepreneur', 'market', 'finance', 'economy', 'investment', 'sales', 'marketing', 'strategy', 'company', 'ceo', 'revenue', 'profit', 'growth'],
            'Science': ['science', 'research', 'study', 'scientist', 'experiment', 'discovery', 'biology', 'chemistry', 'physics', 'medicine', 'health', 'climate', 'space', 'nasa'],
            'Politics': ['politics', 'government', 'election', 'congress', 'senate', 'president', 'policy', 'legislation', 'democrat', 'republican', 'vote', 'campaign'],
            'Sports': ['sports', 'football', 'basketball', 'baseball', 'soccer', 'nfl', 'nba', 'athlete', 'team', 'game', 'championship', 'olympics'],
            'Entertainment': ['entertainment', 'movie', 'film', 'music', 'celebrity', 'actor', 'netflix', 'streaming', 'tv', 'show', 'concert', 'album'],
            'Design': ['design', 'ux', 'ui', 'interface', 'graphic', 'typography', 'layout', 'figma', 'sketch', 'css', 'creative'],
            'Education': ['education', 'learning', 'school', 'university', 'student', 'teacher', 'course', 'tutorial', 'training'],
            'Travel': ['travel', 'tourism', 'destination', 'trip', 'vacation', 'hotel', 'flight', 'airport'],
            'Food': ['food', 'recipe', 'cooking', 'restaurant', 'chef', 'cuisine', 'meal', 'ingredient'],
            'Culture': ['culture', 'art', 'history', 'museum', 'book', 'literature', 'philosophy'],
            'Productivity': ['productivity', 'workflow', 'efficiency', 'organization', 'time management', 'gtd', 'habits'],
            'Career': ['career', 'job', 'hiring', 'interview', 'resume', 'salary', 'remote work', 'freelance'],
            'Cryptocurrency': ['crypto', 'bitcoin', 'blockchain', 'ethereum', 'nft', 'defi', 'web3'],
            'Gaming': ['gaming', 'game', 'video game', 'esports', 'xbox', 'playstation', 'nintendo']
        };

        this.maxTags = 5;
    }

    async generateTags(title, content, excerpt) {
        const text = `${title} ${excerpt} ${content}`.toLowerCase();
        const tags = new Set();

        // Extract category-based tags
        for (const [category, keywords] of Object.entries(this.tagCategories)) {
            for (const keyword of keywords) {
                if (text.includes(keyword.toLowerCase())) {
                    tags.add(category);
                    break; // Only add category once
                }
            }
        }

        // Extract keyword-based tags from title and content
        const extractedKeywords = this.extractKeywords(title, content);
        extractedKeywords.forEach(kw => tags.add(kw));

        // Convert to array and limit
        const tagsArray = Array.from(tags).slice(0, this.maxTags);

        // If no tags found, add a generic tag
        if (tagsArray.length === 0) {
            tagsArray.push('Article');
        }

        return tagsArray;
    }

    extractKeywords(title, content) {
        const keywords = new Set();

        // Extract capitalized words (likely important nouns/names)
        const capitalizedPattern = /\b[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*\b/g;
        const capitalizedWords = title.match(capitalizedPattern) || [];

        capitalizedWords.forEach(word => {
            if (word.length > 3 && !this.isCommonWord(word)) {
                keywords.add(word);
            }
        });

        // Extract quoted terms
        const quotedPattern = /"([^"]+)"/g;
        let match;
        while ((match = quotedPattern.exec(title + ' ' + content)) !== null) {
            if (match[1].length > 3) {
                keywords.add(match[1]);
            }
        }

        return Array.from(keywords).slice(0, 3);
    }

    isCommonWord(word) {
        const commonWords = ['The', 'This', 'That', 'With', 'From', 'Have', 'More', 'When', 'Where', 'What', 'Which', 'Your', 'Their', 'There', 'Some', 'Many', 'Much', 'Other'];
        return commonWords.includes(word);
    }

    // Method to suggest tags based on existing articles
    suggestRelatedTags(currentTags, allTags) {
        const suggestions = [];

        // Find tags that frequently appear together with current tags
        // This is a simple implementation; could be enhanced with co-occurrence analysis

        return suggestions;
    }

    // Normalize tags to prevent duplicates with different casings
    normalizeTags(tags) {
        const normalized = new Set();
        tags.forEach(tag => {
            const normalizedTag = tag.charAt(0).toUpperCase() + tag.slice(1).toLowerCase();
            normalized.add(normalizedTag);
        });
        return Array.from(normalized);
    }
}
