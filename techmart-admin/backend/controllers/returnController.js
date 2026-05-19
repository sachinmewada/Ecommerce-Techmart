const Return = require('../models/Return');

exports.requestReturn = async (req, res) => {
    try {
        const { id } = req.params; // order_id
        await Return.request(id, req.body);
        res.status(201).json({ message: 'Return request submitted mapping natively.' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to submit return request.' });
    }
};

exports.listAllReturns = async (req, res) => {
    try {
        const returns = await Return.listAll();
        res.status(200).json(returns);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch returns.' });
    }
};

exports.updateReturnStatus = async (req, res) => {
    try {
        const { id } = req.params; // return_id
        const { status } = req.body;
        await Return.updateStatus(id, status);
        res.status(200).json({ message: 'Return status updated successfully.' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to update return status.' });
    }
};
