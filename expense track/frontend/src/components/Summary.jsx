function Summary({ totalIncome, totalExpense }) {
    return (
        <div className="summary-grid">
            <div className="summary-card income">
                <div className="summary-icon">📈</div>
                <div>
                    <p className="summary-label">Total Income</p>
                    <h3 className="summary-amount">₹{totalIncome.toLocaleString('en-IN')}</h3>
                </div>
            </div>
            <div className="summary-card expense">
                <div className="summary-icon">📉</div>
                <div>
                    <p className="summary-label">Total Expense</p>
                    <h3 className="summary-amount">₹{totalExpense.toLocaleString('en-IN')}</h3>
                </div>
            </div>
        </div>
    );
}

export default Summary;