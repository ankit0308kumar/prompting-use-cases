function calculateBTS(userId, tx, history) {
    let velocityRisk = 0;
    let locationRisk = 0;
    let amountRisk = Math.min(1, tx.amount / 10000);

    if (history.length > 0) {
        const lastTx = history[history.length - 1];
        const timeDiff = (tx.timestamp - lastTx.timestamp); // in seconds

        // Velocity: If too fast
        if (timeDiff < 60) velocityRisk = 0.8;
        else if (timeDiff < 300) velocityRisk = 0.4;

        // Location: Check distance (very simplified)
        const dLat = Math.abs(tx.location.lat - lastTx.location.lat);
        const dLon = Math.abs(tx.location.lon - lastTx.location.lon);
        if (dLat > 40 || dLon > 40) locationRisk = 0.7;
    } else {
        // New user baseline
        return 0.1;
    }

    const score = (velocityRisk * 0.4) + (locationRisk * 0.3) + (amountRisk * 0.3);
    return parseFloat(score.toFixed(3));
}

module.exports = { calculateBTS };
