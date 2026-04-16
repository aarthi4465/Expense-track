import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = ['#6366f1', '#f59e0b', '#10b981', '#ef4444', '#3b82f6', '#8b5cf6', '#ec4899', '#14b8a6'];

function ExpenseChart({ transactions }) {
    // Group expenses by category
    const categoryData = transactions
        .filter((t) => t.type === 'expense')
        .reduce((acc, t) => {
            const existing = acc.find((item) => item.name === t.category);
            if (existing) {
                existing.value += t.amount;
            } else {
                acc.push({ name: t.category, value: t.amount });
            }
            return acc;
        }, []);

    if (categoryData.length === 0) {
        return (
            <div className="chart-card">
                <h3>📊 Expense Breakdown</h3>
                <p className="empty-msg">Add expenses to see chart!</p>
            </div>
        );
    }

    return (
        <div className="chart-card">
            <h3>📊 Expense Breakdown</h3>
            <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                    <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={5}
                        dataKey="value"
                    >
                        {categoryData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip formatter={(value) => `₹${value.toLocaleString('en-IN')}`} />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}

export default ExpenseChart;