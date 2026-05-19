const Notification = require('../models/Notification');

exports.getNotifications = async (req, res) => {
    try {
        const userId = req.user.userId;
        const notifications = await Notification.getAll(userId);
        res.status(200).json(notifications);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch notifications.' });
    }
};

exports.markAllRead = async (req, res) => {
    try {
        const userId = req.user.userId;
        await Notification.markAllRead(userId);
        res.status(200).json({ message: 'All notifications marked as read.' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to update notifications.' });
    }
};
