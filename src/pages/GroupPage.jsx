import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import ExpenseForm from '../components/ExpenseForm.jsx';
import ExpenseList from '../components/ExpenseList.jsx';
import { useData } from '../context/DataContext.jsx';

const GroupPage = () => {
  const { id } = useParams();
  const { getGroupById, getExpensesByGroup, addExpense } = useData();
  const group = getGroupById(id);
  const expenses = getExpensesByGroup(id);

  // Calculate balances
  const balances = useMemo(() => {
    const members = group?.members || [];
    const bal = Object.fromEntries(members.map((m) => [m, 0]));
    expenses.forEach((ex) => {
      const share = ex.amount / ex.splitBetween.length;
      ex.splitBetween.forEach((m) => {
        bal[m] -= share;
      });
      bal[ex.paidBy] += ex.amount;
    });
    return bal;
  }, [group, expenses]);

  // Handle new expense
  const handleAddExpense = (data) => {
    addExpense(id, {
      title: data.description,
      description: data.description,
      amount: data.amount,
      paidBy: data.paidBy,
      splitBetween: data.splitBetween,
      date: data.date,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-green-100 via-blue-50 to-green-50">
      <Navbar />
      <div className="max-w-4xl mx-auto p-6">
        {/* Group Header */}
        <h2 className="text-3xl font-bold text-center mb-6 text-green-800">
          {group?.name || 'Group'}
        </h2>

        {/* Expense Form */}
        <div className="bg-white shadow-lg rounded-2xl p-5 mb-8">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">Add Expense</h3>
          <ExpenseForm members={group?.members || []} onAdd={handleAddExpense} />
        </div>

        {/* Expense List */}
        <div className="bg-white shadow-lg rounded-2xl p-5 mb-8">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">Expenses</h3>
          <ExpenseList items={expenses} />
        </div>

        {/* Balances */}
        <div className="bg-white shadow-lg rounded-2xl p-5">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">Balances</h3>
          <ul className="space-y-3">
            {Object.entries(balances).map(([member, amount]) => (
              <li
                key={member}
                className={`p-3 rounded-lg flex justify-between items-center ${
                  amount >= 0 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                }`}
              >
                <span className="font-medium">{member}</span>
                <span className="font-bold">{amount.toFixed(2)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default GroupPage;
