function Balance({ balance }) {
    return (
        <div className="balance-card">
            <p className="balance-label">Total Balance</p>
            <h2 className={`balance-amount ${balance >= 0 ? 'positive' : 'negative'}`}>
                ₹{balance.toLocaleString('en-IN')}
            </h2>
        </div>
    );
}

export default Balance;