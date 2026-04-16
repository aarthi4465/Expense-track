import { useState, useEffect } from 'react';
import Header from './components/Header';
import Balance from './components/Balance';
import Summary from './components/Summary';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import ExpenseChart from './components/ExpenseChart';
import { getTransactions, getSummary, addTransaction, deleteTransaction } from './api';
import './App.css';

function App() {
    const [transactions, setTransactions] = useState([]);
    const [summary, setSummary] = useState({
        totalIncome: 0,
        totalExpense: 0,
        balance: 0,
    });
    const [loading, setLoading] = useState(false);

    // Fetch all transactions from backend
    const fetchTransactions = async () => {
        try {
            const res = await getTransactions();
            setTransactions(res.data.data);
        } catch (err) {
            console.error('Error fetching transactions:', err);
        }
    };

    // Fetch summary from backend
    const fetchSummary = async () => {
        try {
            const res = await getSummary();
            setSummary(res.data.data);
        } catch (err) {
            console.error('Error fetching summary:', err);
        }
    };

    // Add a new transaction
    const handleAdd = async (formData) => {
        try {
            setLoading(true);
            await addTransaction(formData);
            await fetchTransactions();
            await fetchSummary();
        } catch (err) {
            console.error('Error adding transaction:', err);
        } finally {
            setLoading(false);
        }
    };

    // Delete a transaction
    const handleDelete = async (id) => {
        try {
            await deleteTransaction(id);
            await fetchTransactions();
            await fetchSummary();
        } catch (err) {
            console.error('Error deleting transaction:', err);
        }
    };

    // Load data when app starts
    useEffect(() => {
        fetchTransactions();
        fetchSummary();
    }, []);

    return (
        <div className="app">
            <Header />
            <div className="container">
                <Balance balance={summary.balance} />
                <Summary
                    totalIncome={summary.totalIncome}
                    totalExpense={summary.totalExpense}
                />
                <div className="main-grid">
                    <div className="left-panel">
                        <TransactionForm onAdd={handleAdd} loading={loading} />
                        <ExpenseChart transactions={transactions} />
                    </div>
                    <div className="right-panel">
                        <TransactionList
                            transactions={transactions}
                            onDelete={handleDelete}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;