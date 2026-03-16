const STORAGE_KEY = 'expense_tracker_data';
const THEME_KEY = 'expense_tracker_theme';

export const saveExpenses = (expenses) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
};

export const getExpenses = () => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
};

export const saveTheme = (isDark) => {
    localStorage.setItem(THEME_KEY, JSON.stringify(isDark));
};

export const getTheme = () => {
    const data = localStorage.getItem(THEME_KEY);
    return data ? JSON.parse(data) : false;
};

export const exportToCSV = (expenses) => {
    const headers = ['Date', 'Amount', 'Category', 'Description'];
    const rows = expenses.map(exp => [
        exp.date,
        exp.amount,
        exp.category,
        exp.description
    ]);

    const csvContent = [
        headers.join(','),
        ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `expenses_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};
