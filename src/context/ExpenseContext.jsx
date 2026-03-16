import React, { createContext, useContext, useState, useEffect } from 'react';
import { getExpenses, saveExpenses, getTheme, saveTheme } from '../utils/localStorage';

const ExpenseContext = createContext();

export const CATEGORIES = [
    { id: 'food', name: 'Food', icon: 'Utensils', color: '#EF4444' },
    { id: 'shopping', name: 'Shopping', icon: 'ShoppingBag', color: '#8B5CF6' },
    { id: 'transport', name: 'Transport', icon: 'Car', color: '#3B82F6' },
    { id: 'bills', name: 'Bills', icon: 'FileText', color: '#F59E0B' },
    { id: 'entertainment', name: 'Entertainment', icon: 'Music', color: '#EC4899' },
    { id: 'other', name: 'Other', icon: 'Grid', color: '#6B7280' },
];

export const ExpenseProvider = ({ children }) => {
    const [expenses, setExpenses] = useState([]);
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('All');
    const [sortBy, setSortBy] = useState('date-desc');
    const [budgetLimit, setBudgetLimit] = useState(2000); // Default budget

    // Load initial data
    useEffect(() => {
        setExpenses(getExpenses());
        setIsDarkMode(getTheme());
    }, []);

    // Sync theme with body class
    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        saveTheme(isDarkMode);
    }, [isDarkMode]);

    const addExpense = (expense) => {
        const newExpenses = [
            ...expenses,
            { ...expense, id: Date.now().toString() }
        ];
        setExpenses(newExpenses);
        saveExpenses(newExpenses);
    };

    const updateExpense = (id, updatedExpense) => {
        const newExpenses = expenses.map(exp =>
            exp.id === id ? { ...updatedExpense, id } : exp
        );
        setExpenses(newExpenses);
        saveExpenses(newExpenses);
    };

    const deleteExpense = (id) => {
        const newExpenses = expenses.filter(exp => exp.id !== id);
        setExpenses(newExpenses);
        saveExpenses(newExpenses);
    };

    const toggleTheme = () => setIsDarkMode(!isDarkMode);

    // Derived stats
    const totalBalance = expenses.reduce((acc, curr) => acc + (curr.type === 'income' ? curr.amount : -curr.amount), 0);
    const totalExpenses = expenses.filter(e => e.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
    const totalIncome = expenses.filter(e => e.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);

    const filteredExpenses = expenses
        .filter(exp => {
            const matchesSearch = exp.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                exp.category.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = filterCategory === 'All' || exp.category === filterCategory;
            return matchesSearch && matchesCategory;
        })
        .sort((a, b) => {
            if (sortBy === 'date-desc') return new Date(b.date) - new Date(a.date);
            if (sortBy === 'date-asc') return new Date(a.date) - new Date(b.date);
            if (sortBy === 'amount-desc') return b.amount - a.amount;
            if (sortBy === 'amount-asc') return a.amount - b.amount;
            return 0;
        });

    return (
        <ExpenseContext.Provider value={{
            expenses,
            filteredExpenses,
            addExpense,
            updateExpense,
            deleteExpense,
            isDarkMode,
            toggleTheme,
            searchTerm,
            setSearchTerm,
            filterCategory,
            setFilterCategory,
            sortBy,
            setSortBy,
            totalBalance,
            totalExpenses,
            totalIncome,
            budgetLimit,
            setBudgetLimit
        }}>
            {children}
        </ExpenseContext.Provider>
    );
};

export const useExpenses = () => useContext(ExpenseContext);
