import React from 'react';
import {
    Search,
    Sun,
    Moon,
    Menu,
    Wallet,
    Calendar
} from 'lucide-react';
import { useExpenses } from '../../context/ExpenseContext';
import { format } from 'date-fns';

const Navbar = ({ onMenuClick }) => {
    const { isDarkMode, toggleTheme, searchTerm, setSearchTerm, totalBalance } = useExpenses();
    const currentDate = format(new Date(), 'EEEE, MMMM do');

    return (
        <header className="sticky top-0 z-30 w-full glass-card !rounded-none !p-4 border-x-0 border-t-0 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-1">
                <button
                    className="lg:hidden p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
                    onClick={onMenuClick}
                >
                    <Menu size={24} />
                </button>

                <div className="relative hidden md:block max-w-md w-full">
                    <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
                        <Search size={18} />
                    </span>
                    <input
                        type="text"
                        className="w-full pl-10 pr-4 py-2 bg-slate-100/50 dark:bg-slate-800/50 border-none rounded-xl focus:ring-2 focus:ring-primary-500 transition-all"
                        placeholder="Search transactions..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="flex items-center gap-3 md:gap-6">
                <div className="hidden lg:flex flex-col items-end">
                    <div className="flex items-center gap-2 text-slate-400 mb-1">
                        <Calendar size={14} />
                        <span className="text-xs font-medium uppercase tracking-wider">{currentDate}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Wallet size={16} className="text-primary-500" />
                        <span className="font-bold text-lg">
                            ₹{totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </span>
                    </div>
                </div>

                <button
                    onClick={toggleTheme}
                    className="p-3 bg-slate-100/50 dark:bg-slate-800/50 rounded-xl hover:bg-primary-50 dark:hover:bg-primary-900/30 text-slate-600 dark:text-slate-300 hover:text-primary-600 transition-all"
                >
                    {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                </button>

                <div className="flex items-center gap-2 pl-4 border-l border-slate-200 dark:border-slate-800">
                    <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 font-bold overflow-hidden border-2 border-primary-500/20">
                        <img
                            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Aditya"
                            alt="User"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
