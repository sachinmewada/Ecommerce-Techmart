const Coupon = require('../models/Coupon');

exports.createCoupon = async (req, res) => {
    try {
        await Coupon.create(req.body);
        res.status(201).json({ message: 'Coupon created mapping natively.' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to create coupon.' });
    }
};

exports.listCoupons = async (req, res) => {
    try {
        const coupons = await Coupon.listAll();
        res.status(200).json(coupons);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch coupons.' });
    }
};

exports.deleteCoupon = async (req, res) => {
    try {
        const { code } = req.params;
        await Coupon.delete(code);
        res.status(200).json({ message: 'Coupon deleted successfully.' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete coupon.' });
    }
};

exports.applyCoupon = async (req, res) => {
    try {
        const { code, cartTotal } = req.body;
        const result = await Coupon.validate(code, cartTotal);
        if (!result.valid) {
            return res.status(400).json({ error: result.message });
        }
        res.status(200).json(result);
    } catch (err) {
        res.status(500).json({ error: 'Failed to apply coupon.' });
    }
};
