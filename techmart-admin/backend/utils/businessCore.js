exports.calculateTotalWithGST = (subtotal, gstRate = 0.18) => {
    if (subtotal < 0) throw new Error('Subtotal parameters absolutely cannot logically register mathematically native negative vectors.');
    return parseFloat((subtotal + (subtotal * gstRate)).toFixed(2));
};

exports.deductStock = (currentStock, quantityRequested) => {
    if (quantityRequested < 0) throw new Error('Quantity cannot negatively regress datasets logically.');
    if (currentStock < quantityRequested) throw new Error(`Out of stock. Inventory boundaries halted locally restricting native execution paths explicitly.`);
    return currentStock - quantityRequested;
};

exports.checkThresholdAlert = (remainingStock, threshold) => {
    return remainingStock <= threshold;
};
