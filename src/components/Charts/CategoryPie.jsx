import React from 'react';
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    Legend
} from 'recharts';
import { useExpenses, CATEGORIES } from '../../context/ExpenseContext';

const CategoryPie = () => {
    const { expenses } = useExpenses();

    const data = CATEGORIES.map(cat => {
        const amount = expenses
            .filter(e => e.type === 'expense' && e.category === cat.name)
            .reduce((acc, curr) => acc + curr.amount, 0);
        return { name: cat.name, value: amount, color: cat.color };
    }).filter(d => d.value > 0);

    if (data.length === 0) {
        return (
            <div className="h-[300px] flex items-center justify-center text-slate-400">
                No expense data to display
            </div>
        );
    }

    return (
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Pie>
                    <Tooltip
                        formatter={(value) => `₹${value.toLocaleString()}`}
                        contentStyle={{
                            borderRadius: '16px',
                            border: 'none',
                            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                        }}
                    />
                    <Legend
                        verticalAlign="bottom"
                        height={36}
                        iconType="circle"
                        formatter={(value) => <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{value}</span>}
                    />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default CategoryPie;
