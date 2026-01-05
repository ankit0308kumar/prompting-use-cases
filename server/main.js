const WebSocket = require('ws');
const { generateMockTransaction } = require('./generator');
const { updateStats, calculateBTS } = require('./logic');
const { validateTransaction } = require('./ai_validator');

const wss = new WebSocket.Server({ port: 8000 });

console.log('Antigravity Fraud Backend (Node.js) running on port 8000');

const userTxHistory = {};

wss.on('connection', (ws) => {
    console.log('Client connected to stream');

    const interval = setInterval(async () => {
        const tx = generateMockTransaction();
        const userId = tx.userId;

        if (!userTxHistory[userId]) {
            userTxHistory[userId] = [];
        }

        // Calculate Behavioral Trust Score
        const bts = calculateBTS(userId, tx, userTxHistory[userId]);
        tx.bts = bts;

        // Decision Engine
        if (bts > 0.5) {
            console.log(`High Risk Detected for ${userId}: BTS ${bts}. Calling Gemini...`);
            const history = userTxHistory[userId].slice(-5);
            try {
                const aiDecision = await validateTransaction(tx, history);
                tx.ai_decision = aiDecision;
                tx.status = aiDecision.status === 'MFA' ? 'FLAGGED' : aiDecision.status + 'ED';
                tx.reasoning = aiDecision.reasoning;
            } catch (err) {
                tx.status = 'FLAGGED';
                tx.reasoning = 'AI validation failed. Fallback to MFA.';
            }
        } else {
            tx.ai_decision = null;
            tx.status = 'APPROVED';
            tx.reasoning = 'Behavioral patterns consistent with history. Low risk.';
        }

        // Update history
        userTxHistory[userId].push(tx);

        ws.send(JSON.stringify(tx));
    }, 3000);

    ws.on('close', () => {
        console.log('Client disconnected');
        clearInterval(interval);
    });
});
