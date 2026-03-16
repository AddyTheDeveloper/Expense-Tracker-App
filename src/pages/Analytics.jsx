import React from 'react';
import MonthlySpending from '../components/Charts/MonthlySpending';
import CategoryPie from '../components/Charts/CategoryPie';
import IncomeExpenseLine from '../components/Charts/IncomeExpenseLine';
import { motion } from 'framer-motion';

const Analytics = () => {
    return (
        <div className="space-y-8 pb-12">
            <div>
                <h1 className="text-3xl font-bold">Analytics & Insights</h1>
                <p className="text-slate-500 dark:text-slate-400">Deep dive into your spending patterns and financial health.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="glass-card"
                >
                    <h2 className="text-xl font-bold mb-6">Income vs Expenses</h2>
                    <IncomeExpenseLine />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="glass-card"
                >
                    <h2 className="text-xl font-bold mb-6">Expense Distribution</h2>
                    <CategoryPie />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="md:col-span-2 glass-card"
                >
                    <h2 className="text-xl font-bold mb-6">Monthly Growth Trend</h2>
                    <MonthlySpending />
                </motion.div>
            </div>

            <div className="glass-card bg-primary-600 text-white p-8 overflow-hidden relative">
                <div className="relative z-10">
                    <h2 className="text-2xl font-bold mb-2">Smart Saving Tip</h2>
                    <p className="text-primary-100 max-w-2xl">
                        Based on your last 30 days, your spending in <strong>Shopping</strong> is 15% higher than last month.
                        Consider setting a budget limit to save more this month!
                    </p>
                    <button className="mt-6 px-6 py-3 bg-white text-primary-600 font-bold rounded-xl hover:bg-primary-50 transition-all">
                        Set Budget Limit
                    </button>
                </div>
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <svg width="200" height="200" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                    </svg>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
