import React, { useState, useEffect } from 'react';
import { X, Save, AlertCircle } from 'lucide-react';
import { CATEGORIES, useExpenses } from '../../context/ExpenseContext';
import { motion, AnimatePresence } from 'framer-motion';

const ExpenseForm = ({ isOpen, onClose, editingExpense }) => {
    const { addExpense, updateExpense } = useExpenses();
    const [formData, setFormData] = useState({
        amount: '',
        category: 'Other',
        description: '',
        date: new Date().toISOString().split('T')[0],
        type: 'expense'
    });

    useEffect(() => {
        if (editingExpense) {
            setFormData(editingExpense);
        } else {
            setFormData({
                amount: '',
                category: 'Other',
                description: '',
                date: new Date().toISOString().split('T')[0],
                type: 'expense'
            });
        }
    }, [editingExpense, isOpen]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = {
            ...formData,
            amount: parseFloat(formData.amount)
        };

        if (editingExpense) {
            updateExpense(editingExpense.id, data);
        } else {
            addExpense(data);
        }
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                        onClick={onClose}
                    />
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.95, opacity: 0, y: 20 }}
                        className="relative w-full max-w-lg glass shadow-2xl rounded-3xl overflow-hidden"
                    >
                        <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-800">
                            <h2 className="text-2xl font-bold">
                                {editingExpense ? 'Edit Transaction' : 'Add Transaction'}
                            </h2>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-8 space-y-6">
                            <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl">
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, type: 'expense' })}
                                    className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${formData.type === 'expense'
                                            ? 'bg-white dark:bg-slate-700 shadow-sm text-primary-600'
                                            : 'text-slate-500'
                                        }`}
                                >
                                    Expense
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, type: 'income' })}
                                    className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${formData.type === 'income'
                                            ? 'bg-white dark:bg-slate-700 shadow-sm text-emerald-600'
                                            : 'text-slate-500'
                                        }`}
                                >
                                    Income
                                </button>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Amount</label>
                                    <div className="relative">
                                        <span className="absolute inset-y-0 left-4 flex items-center text-slate-400 font-bold">₹</span>
                                        <input
                                            type="number"
                                            required
                                            step="0.01"
                                            placeholder="0.00"
                                            value={formData.amount}
                                            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                            className="w-full pl-8 pr-4 py-3 bg-slate-100 dark:bg-slate-800 border-none rounded-2xl focus:ring-2 focus:ring-primary-500 font-bold text-lg"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Category</label>
                                    <select
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-800 border-none rounded-2xl focus:ring-2 focus:ring-primary-500 font-medium"
                                    >
                                        {CATEGORIES.map(cat => (
                                            <option key={cat.id} value={cat.name}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Description</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g. Grocery shopping"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-800 border-none rounded-2xl focus:ring-2 focus:ring-primary-500"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Date</label>
                                <input
                                    type="date"
                                    required
                                    value={formData.date}
                                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                    className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-800 border-none rounded-2xl focus:ring-2 focus:ring-primary-500"
                                />
                            </div>

                            <div className="pt-4 flex gap-4">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="flex-1 py-4 font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-2xl shadow-lg shadow-primary-500/30 transition-all flex items-center justify-center gap-2"
                                >
                                    <Save size={20} />
                                    {editingExpense ? 'Update' : 'Save'} Transaction
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default ExpenseForm;
