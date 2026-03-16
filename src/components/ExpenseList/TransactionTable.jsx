import React from 'react';
import {
    Search,
    Filter,
    Download,
    Trash2,
    Edit3,
    MoreVertical,
    ArrowUpDown,
    FileDown
} from 'lucide-react';
import { useExpenses, CATEGORIES } from '../../context/ExpenseContext';
import { format } from 'date-fns';
import { exportToCSV } from '../../utils/localStorage';

const TransactionTable = ({ onEdit, onDelete }) => {
    const {
        filteredExpenses,
        searchTerm,
        setSearchTerm,
        filterCategory,
        setFilterCategory,
        sortBy,
        setSortBy
    } = useExpenses();

    const getCategoryIcon = (categoryName) => {
        const category = CATEGORIES.find(c => c.name === categoryName);
        return category ? category.color : '#6B7280';
    };

    return (
        <div className="glass-card !p-0 overflow-hidden">
            <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800">
                <div>
                    <h2 className="text-xl font-bold">Recent Transactions</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Manage and track your spending history</p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <div className="relative">
                        <select
                            value={filterCategory}
                            onChange={(e) => setFilterCategory(e.target.value)}
                            className="pl-4 pr-10 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary-500 appearance-none cursor-pointer"
                        >
                            <option value="All">All Categories</option>
                            {CATEGORIES.map(cat => (
                                <option key={cat.id} value={cat.name}>{cat.name}</option>
                            ))}
                        </select>
                        <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                            <Filter size={14} />
                        </div>
                    </div>

                    <button
                        onClick={() => exportToCSV(filteredExpenses)}
                        className="flex items-center gap-2 px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-xl text-sm font-bold hover:bg-primary-200 dark:hover:bg-primary-900/50 transition-all"
                    >
                        <FileDown size={16} />
                        <span className="hidden sm:inline">Export CSV</span>
                    </button>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50/50 dark:bg-slate-800/20 text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
                            <th className="px-6 py-4 font-semibold">
                                <button
                                    onClick={() => setSortBy(sortBy === 'date-desc' ? 'date-asc' : 'date-desc')}
                                    className="flex items-center gap-2 hover:text-primary-500 transition-colors"
                                >
                                    Date <ArrowUpDown size={12} />
                                </button>
                            </th>
                            <th className="px-6 py-4 font-semibold">Category</th>
                            <th className="px-6 py-4 font-semibold">Description</th>
                            <th className="px-6 py-4 font-semibold text-right">
                                <button
                                    onClick={() => setSortBy(sortBy === 'amount-desc' ? 'amount-asc' : 'amount-desc')}
                                    className="flex items-center gap-2 ml-auto hover:text-primary-500 transition-colors"
                                >
                                    Amount <ArrowUpDown size={12} />
                                </button>
                            </th>
                            <th className="px-6 py-4 font-semibold text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {filteredExpenses.length > 0 ? (
                            filteredExpenses.map((expense) => (
                                <tr
                                    key={expense.id}
                                    className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors"
                                >
                                    <td className="px-6 py-4 text-sm font-medium">
                                        {format(new Date(expense.date), 'MMM dd, yyyy')}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div
                                                className="w-2 h-2 rounded-full"
                                                style={{ backgroundColor: getCategoryIcon(expense.category) }}
                                            />
                                            <span className="text-sm font-medium">{expense.category}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-1">{expense.description}</p>
                                    </td>
                                    <td className={`px-6 py-4 text-sm font-bold text-right ${expense.type === 'income' ? 'text-emerald-500' : 'text-slate-900 dark:text-white'
                                        }`}>
                                        {expense.type === 'income' ? '+' : '-'}₹{expense.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() => onEdit(expense)}
                                                className="p-2 text-slate-400 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-all"
                                            >
                                                <Edit3 size={16} />
                                            </button>
                                            <button
                                                onClick={() => onDelete(expense.id)}
                                                className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg transition-all"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                        <button className="sm:hidden p-2 text-slate-400">
                                            <MoreVertical size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="px-6 py-12 text-center text-slate-500 dark:text-slate-400">
                                    <div className="flex flex-col items-center gap-2">
                                        <Search size={40} className="text-slate-300 dark:text-slate-700 mb-2" />
                                        <p className="text-lg font-medium">No transactions found</p>
                                        <p className="text-sm">Try adjusting your search or filters</p>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TransactionTable;
