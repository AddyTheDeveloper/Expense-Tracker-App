import React from 'react';
import {
    TrendingUp,
    TrendingDown,
    Wallet,
    CreditCard,
    ArrowUpRight,
    ArrowDownRight,
    Target
} from 'lucide-react';
import { useExpenses } from '../../context/ExpenseContext';
import { motion } from 'framer-motion';

const StatCard = ({ title, amount, icon: Icon, trend, trendValue, color, delay }) => {
    const isPositive = trend === 'up';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
            className="glass-card flex flex-col justify-between group h-full"
        >
            <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-2xl ${color} bg-opacity-20 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                    <Icon size={24} className={color.replace('bg-', 'text-')} />
                </div>
                {trendValue && (
                    <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold ${isPositive ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30' : 'bg-rose-100 text-rose-600 dark:bg-rose-900/30'
                        }`}>
                        {isPositive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                        {trendValue}%
                    </div>
                )}
            </div>

            <div>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1 uppercase tracking-wider">
                    {title}
                </p>
                <h3 className="text-2xl font-bold tracking-tight">
                    ₹{amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </h3>
            </div>
        </motion.div>
    );
};

const StatCards = () => {
    const { totalBalance, totalExpenses, totalIncome, budgetLimit } = useExpenses();

    // Mock trend values for visual appeal
    const stats = [
        {
            title: 'Total Balance',
            amount: totalBalance,
            icon: Wallet,
            trend: 'up',
            trendValue: 12.5,
            color: 'bg-primary-500',
            delay: 0.1
        },
        {
            title: 'Total Income',
            amount: totalIncome,
            icon: TrendingUp,
            trend: 'up',
            trendValue: 8.2,
            color: 'bg-emerald-500',
            delay: 0.2
        },
        {
            title: 'Total Expenses',
            amount: totalExpenses,
            icon: TrendingDown,
            trend: 'down',
            trendValue: 5.4,
            color: 'bg-rose-500',
            delay: 0.3
        },
        {
            title: 'Monthly Budget',
            amount: budgetLimit,
            icon: Target,
            trend: 'up',
            trendValue: null,
            color: 'bg-amber-500',
            delay: 0.4
        },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
                <StatCard key={index} {...stat} />
            ))}
        </div>
    );
};

export default StatCards;
