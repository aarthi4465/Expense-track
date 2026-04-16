const express = require('express');
const router = express.Router();

// ⚠️ Make sure this path is correct!
const Transaction = require('../models/Transaction');

// Test that Transaction loaded correctly
console.log('Transaction model loaded:', typeof Transaction.find);

// GET all transactions
router.get('/', async (req, res) => {
    try {
        const transactions = await Transaction.find().sort({ date: -1 });
        res.json({ success: true, data: transactions });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// GET summary — MUST be before /:id
router.get('/summary', async (req, res) => {
    try {
        const transactions = await Transaction.find();

        const totalIncome = transactions
            .filter((t) => t.type === 'income')
            .reduce((sum, t) => sum + t.amount, 0);

        const totalExpense = transactions
            .filter((t) => t.type === 'expense')
            .reduce((sum, t) => sum + t.amount, 0);

        const balance = totalIncome - totalExpense;

        res.json({
            success: true,
            data: { totalIncome, totalExpense, balance },
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// POST add transaction
router.post('/', async (req, res) => {
    try {
        const { title, amount, type, category, date, note } = req.body;

        // Log what we received
        console.log('Received transaction:', req.body);

        const transaction = await Transaction.create({
            title,
            amount,
            type,
            category,
            date,
            note,
        });

        console.log('Saved transaction:', transaction);
        res.status(201).json({ success: true, data: transaction });
    } catch (err) {
        console.error('Error saving:', err.message);
        res.status(400).json({ success: false, message: err.message });
    }
});

// DELETE transaction — MUST be after /summary
router.delete('/:id', async (req, res) => {
    try {
        const transaction = await Transaction.findById(req.params.id);
        if (!transaction) {
            return res.status(404).json({ success: false, message: 'Transaction not found' });
        }
        await transaction.deleteOne();
        res.json({ success: true, message: 'Transaction deleted' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;