/**
 * TechMart AI Review Sentiment Analysis mapping natively
 */

const ReviewAI = {
    positiveWords: ['great', 'excellent', 'love', 'perfect', 'fast', 'good', 'amazing', 'best', 'quality', 'value'],
    negativeWords: ['bad', 'broke', 'slow', 'waste', 'poor', 'worst', 'issue', 'problem', 'delay', 'broken'],

    analyze: function() {
        const reviews = document.querySelectorAll('.review-item');
        if (!reviews.length) return;

        let totalPos = 0;
        let issueMentions = 0;

        reviews.forEach(review => {
            const text = review.querySelector('.review-text').textContent.toLowerCase();
            const sentiment = this.getSentiment(text);
            
            const badge = document.createElement('div');
            if (sentiment === 'positive') {
                badge.className = 'badge bg-success-subtle text-success smaller mb-2';
                badge.innerHTML = '<i class="fas fa-smile me-1"></i> Positive Review';
                totalPos++;
            } else if (sentiment === 'negative') {
                badge.className = 'badge bg-danger-subtle text-danger smaller mb-2';
                badge.innerHTML = '<i class="fas fa-frown me-1"></i> Critical Review';
                issueMentions++;
            }
            
            review.querySelector('.review-content').prepend(badge);
        });

        this.renderSummary(totalPos, reviews.length, issueMentions);
    },

    getSentiment: function(text) {
        let score = 0;
        this.positiveWords.forEach(w => { if (text.includes(w)) score++; });
        this.negativeWords.forEach(w => { if (text.includes(w)) score--; });
        
        if (score > 0) return 'positive';
        if (score < 0) return 'negative';
        return 'neutral';
    },

    renderSummary: function(posCount, total, issues) {
        const summaryBox = document.getElementById('aiReviewSummary');
        if (!summaryBox) return;

        const posPercent = Math.round((posCount / total) * 100);
        const issuePercent = Math.round((issues / total) * 100);

        summaryBox.innerHTML = `
            <div class="bg-primary-subtle p-3 rounded-3 mb-4 border border-primary-subtle">
                <h6 class="fw-bold text-primary mb-2"><i class="fas fa-robot me-2"></i> AI Review Summary</h6>
                <div class="d-flex gap-4">
                    <div class="smaller">
                        <span class="fw-bold text-success">${posPercent}%</span> of reviewers love this product
                    </div>
                    <div class="smaller">
                        <span class="fw-bold text-danger">${issuePercent}%</span> mentioned potential issues
                    </div>
                </div>
            </div>
        `;
    }
};

// This would be called after reviews are loaded mapping natively
window.initReviewAI = () => ReviewAI.analyze();
