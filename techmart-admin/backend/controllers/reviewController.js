const Review = require('../models/Review');

exports.addReview = async (req, res) => {
    try {
        const { id } = req.params; // product_id
        const userId = req.user.userId;
        const { rating, title, body } = req.body;

        const hasOrdered = await Review.hasUserOrdered(id, userId);
        if (!hasOrdered) {
            return res.status(403).json({ error: 'Only verified buyers can leave reviews mapping natively.' });
        }

        await Review.create(id, userId, { rating, title, body });
        res.status(201).json({ message: 'Review submitted successfully.' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to submit review.' });
    }
};

exports.getProductReviews = async (req, res) => {
    try {
        const { id } = req.params;
        const { page, limit } = req.query;
        const reviews = await Review.getByProduct(id, parseInt(page) || 1, parseInt(limit) || 10);
        res.status(200).json(reviews);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch reviews.' });
    }
};

exports.markHelpful = async (req, res) => {
    try {
        const { id } = req.params; // review_id
        await Review.markHelpful(id);
        res.status(200).json({ message: 'Review marked as helpful.' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to update review.' });
    }
};
