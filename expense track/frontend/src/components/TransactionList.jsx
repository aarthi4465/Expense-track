const categoryEmoji = {
    Food: '🍔', Travel: '✈️', Bills: '💡',
    Shopping: '🛍️', Entertainment: '🎬',
    Health: '💊', Salary: '💼', Other: '📦',
};

function TransactionList({ transactions, onDelete }) {
    if (transactions.length === 0) {
        return (
            <div className="list-card">
                <h3>📋 Transactions</h3>
                <p className="empty-msg">No transactions yet. Add one! 👆</p>
            </div>
        );
    }

    return (
        <div className="list-card">
            <h3>📋 Transactions ({transactions.length})</h3>
            <div className="transaction-list">
                {transactions.map((t) => (
                    <div key={t._id} className={`transaction-item ${t.type}`}>
                        <div className="t-left">
                            <span className="t-emoji">{categoryEmoji[t.category] || '📦'}</span>
                            <div className="t-info">
                                <p className="t-title">{t.title}</p>
                                <p className="t-meta">
                                    {t.category} • {new Date(t.date).toLocaleDateString('en-IN')}
                                </p>
                                {t.note && <p className="t-note">📝 {t.note}</p>}
                            </div>
                        </div>
                        <div className="t-right">
                            <p className={`t-amount ${t.type}`}>
                                {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString('en-IN')}
                            </p>
                            <button
                                className="delete-btn"
                                onClick={() => onDelete(t._id)}
                                title="Delete"
                            >
                                🗑️
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default TransactionList;