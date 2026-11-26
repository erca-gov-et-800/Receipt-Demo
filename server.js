const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static(__dirname));
const receipts = {
    "DEMO-1001": {
        receiptNumber: "DEMO-1001",
        amount: "1,500 ETB",
        status: "VALID",
        type: "DEMO RECEIPT"
    },
    "DEMO-1002": {
        receiptNumber: "DEMO-1002",
        amount: "2,500 ETB",
        status: "VALID",
        type: "DEMO RECEIPT"
    }
};

app.get('/api/health', (req, res) => {
    res.json({ status: "OK", project: "Receipt Demo" });
});

app.get('/api/receipt/:number', (req, res) => {
    const receipt = receipts[req.params.number];

    if (!receipt) {
        return res.status(404).json({
            status: "NOT_FOUND",
            message: "Demo receipt not found"
        });
    }

    res.json(receipt);
});

app.listen(3000, '127.0.0.1', () => {
    console.log('Receipt Demo running on http://127.0.0.1:3000');
});
