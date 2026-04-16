import { useState } from 'react';

const categories = [
    'Food', 'Travel', 'Bills', 'Shopping',
    'Entertainment', 'Health', 'Salary', 'Other'
];

function TransactionForm({ onAdd, loading }) {
    const [formData, setFormData] = useState({
        title: '',
        amount: '',
        type: 'expense',
        category: 'Food',
        date: new Date().toISOString().split('T')[0],
        note: '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.title || !formData.amount) {
            alert('Please fill in title and amount!');
            return;
        }
        onAdd({ ...formData, amount: Number(formData.amount) });
        // Reset form
        setFormData({
            title: '',
            amount: '',
            type: 'expense',
            category: 'Food',
            date: new Date().toISOString().split('T')[0],
            note: '',
        });
    };

    return (
        <div className="form-card">
            <h3>➕ Add Transaction</h3>
            <form onSubmit={handleSubmit}>

                {/* Type Toggle */}
                <div className="type-toggle">
                    <button
                        type="button"
                        className={`toggle-btn ${formData.type === 'income' ? 'active-income' : ''}`}
                        onClick={() => setFormData({ ...formData, type: 'income' })}
                    >
                        📈 Income
                    </button>
                    <button
                        type="button"
                        className={`toggle-btn ${formData.type === 'expense' ? 'active-expense' : ''}`}
                        onClick={() => setFormData({ ...formData, type: 'expense' })}
                    >
                        📉 Expense
                    </button>
                </div>

                <div className="form-group">
                    <label>Title</label>
                    <input
                        type="text"
                        name="title"
                        placeholder="e.g. Grocery Shopping"
                        value={formData.title}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <label>Amount (₹)</label>
                    <input
                        type="number"
                        name="amount"
                        placeholder="e.g. 500"
                        value={formData.amount}
                        onChange={handleChange}
                        min="1"
                    />
                </div>

                <div className="form-group">
                    <label>Category</label>
                    <select name="category" value={formData.category} onChange={handleChange}>
                        {categories.map((cat) => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label>Date</label>
                    <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <label>Note (optional)</label>
                    <input
                        type="text"
                        name="note"
                        placeholder="Any extra details..."
                        value={formData.note}
                        onChange={handleChange}
                    />
                </div>

                <button type="submit" className="submit-btn" disabled={loading}>
                    {loading ? 'Adding...' : '➕ Add Transaction'}
                </button>
            </form>
        </div>
    );
}

export default TransactionForm;