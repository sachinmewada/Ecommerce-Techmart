const Wishlist = require('../models/Wishlist');

exports.addToWishlist = async (req, res) => {
    try {
        const { productId } = req.params;
        const userId = req.user.userId;
        const result = await Wishlist.add(userId, productId);
        res.status(200).json({ message: 'Added to wishlist mapping natively.', result });
    } catch (err) {
        res.status(500).json({ error: 'Failed to add to wishlist.' });
    }
};

exports.removeFromWishlist = async (req, res) => {
    try {
        const { productId } = req.params;
        const userId = req.user.userId;
        await Wishlist.remove(userId, productId);
        res.status(200).json({ message: 'Removed from wishlist.' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to remove from wishlist.' });
    }
};

exports.getWishlist = async (req, res) => {
    try {
        const userId = req.user.userId;
        const items = await Wishlist.getAll(userId);
        res.status(200).json(items);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch wishlist.' });
    }
};
