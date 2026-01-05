const { v4: uuidv4 } = require('uuid');

const USERS = ["user_alpha", "user_beta", "user_gamma", "user_delta"];
const CITIES = [
    { name: "New York", lat: 40.7128, lon: -74.0060 },
    { name: "London", lat: 51.5074, lon: -0.1278 },
    { name: "Tokyo", lat: 35.6895, lon: 139.6917 },
    { name: "Berlin", lat: 52.5200, lon: 13.4050 },
    { name: "Dubai", lat: 25.2048, lon: 55.2708 }
];
const DEVICES = ["Chrome/macOS", "Safari/iOS", "Firefox/Win11", "Edge/Android"];

function generateMockTransaction() {
    const city = CITIES[Math.floor(Math.random() * CITIES.length)];
    let amount = Math.random() * 5000;

    // High risk injection
    if (Math.random() > 0.85) {
        amount = 10000 + (Math.random() * 5000);
    }

    return {
        id: uuidv4(),
        userId: USERS[Math.floor(Math.random() * USERS.length)],
        amount: parseFloat(amount.toFixed(2)),
        location: {
            ...city,
            ip: `192.168.1.${Math.floor(Math.random() * 254)}`
        },
        device: {
            id: uuidv4().slice(0, 8),
            type: DEVICES[Math.floor(Math.random() * DEVICES.length)],
            ip: `10.0.0.${Math.floor(Math.random() * 254)}`
        },
        timestamp: Date.now() / 1000,
        memo: ["Transfer", "Payment", "Refund", "New Device Login", "High Value Purchase"][Math.floor(Math.random() * 5)]
    };
}

module.exports = { generateMockTransaction };
