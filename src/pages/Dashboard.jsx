import React, { useState } from 'react';
import StatCards from '../components/Dashboard/StatCards';
import TransactionTable from '../components/ExpenseList/TransactionTable';
import MonthlySpending from '../components/Charts/MonthlySpending';
import CategoryPie from '../components/Charts/CategoryPie';
import ExpenseForm from '../components/ExpenseForm/ExpenseForm';
import ConfirmationModal from '../components/ExpenseList/ConfirmationModal';
import { Plus, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useExpenses } from '../context/ExpenseContext';

const Dashboard = () => {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingExpense, setEditingExpense] = useState(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [expenseToDelete, setExpenseToDelete] = useState(null);
    const { deleteExpense } = useExpenses();

    const handleEdit = (expense) => {
        setEditingExpense(expense);
        setIsFormOpen(true);
    };

    const handleDeleteClick = (id) => {
        setExpenseToDelete(id);
        setIsDeleteModalOpen(true);
    };

    return (
        <div className="space-y-8 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Dashboard Overview</h1>
                    <p className="text-slate-500 dark:text-slate-400">Welcome back! Here's what's happening with your money.</p>
                </div>
                <button
                    onClick={() => {
                        setEditingExpense(null);
                        setIsFormOpen(true);
                    }}
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-2xl shadow-lg shadow-primary-500/30 transition-all active:scale-95"
                >
                    <Plus size={20} />
                    Add Transaction
                </button>
            </div>

            <StatCards />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="lg:col-span-2 glass-card"
                >
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold">Monthly Spending</h2>
                        <button className="text-primary-500 text-sm font-bold flex items-center gap-1 hover:underline">
                            View Details <ArrowRight size={14} />
                        </button>
                    </div>
                    <MonthlySpending />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="glass-card"
                >
                    <h2 className="text-xl font-bold mb-6">By Category</h2>
                    <CategoryPie />
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
            >
                <TransactionTable onEdit={handleEdit} onDelete={handleDeleteClick} />
            </motion.div>

            <ExpenseForm
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                editingExpense={editingExpense}
            />

            <ConfirmationModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={() => {
                    if (expenseToDelete) {
                        deleteExpense(expenseToDelete);
                        setExpenseToDelete(null);
                    }
                }}
                title="Delete Transaction?"
                message="Are you sure you want to delete this transaction? This action cannot be undone."
            />
        </div>
    );
};

export default Dashboard;
