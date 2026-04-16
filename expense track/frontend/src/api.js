import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api',
});

// Get all transactions
export const getTransactions = () => API.get('/transactions');

// Add a new transaction
export const addTransaction = (data) => API.post('/transactions', data);

// Delete a transaction
export const deleteTransaction = (id) => API.delete(`/transactions/${id}`);

// Get summary (income, expense, balance)
export const getSummary = () => API.get('/transactions/summary');