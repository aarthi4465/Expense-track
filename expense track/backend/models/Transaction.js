const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Please add a title'],
            trim: true,
        },
        amount: {
            type: Number,
            required: [true, 'Please add an amount'],
        },
        type: {
            type: String,
            enum: ['income', 'expense'],
            required: true,
        },
        category: {
            type: String,
            enum: [
                'Food',
                'Travel',
                'Bills',
                'Shopping',
                'Entertainment',
                'Health',
                'Salary',
                'Other',
            ],
            default: 'Other',
        },
        date: {
            type: Date,
            default: Date.now,
        },
        note: {
            type: String,
            default: '',
        },
    },
    {
        timestamps: true,
    }
);

// ⚠️ This line is the most important!
module.exports = mongoose.model('Transaction', TransactionSchema);