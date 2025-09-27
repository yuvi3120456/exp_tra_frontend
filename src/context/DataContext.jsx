import { createContext, useContext, useMemo, useState } from 'react';

const DataContext = createContext(null);

const initialGroups = [
  { id: 'g1', name: 'Weekend Trip', members: ['John Doe', 'Jane Smith', 'Bob Jones'] },
  { id: 'g2', name: 'Office Lunch', members: ['John Doe', 'Alice Chen', 'Chris Wong'] },
];

const initialExpenses = [
  { id: 'e1', groupId: 'g1', title: 'Hotel Booking', description: '2 nights', amount: 240, paidBy: 'John Doe', date: '2025-09-22' },
  { id: 'e2', groupId: 'g1', title: 'Dinner', description: 'Italian place', amount: 75, paidBy: 'Jane Smith', date: '2025-09-22' },
];

export const DataProvider = ({ children }) => {
  const [groups, setGroups] = useState(initialGroups);
  const [expenses, setExpenses] = useState(initialExpenses);

  const addGroup = (name, members) => {
    const id = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2);
    setGroups((prev) => [...prev, { id, name, members }]);
    return id;
  };

  const deleteGroup = (groupId) => {
    setGroups((prev) => prev.filter((g) => g.id !== groupId));
    setExpenses((prev) => prev.filter((e) => e.groupId !== groupId));
  };

  const deleteMember = (groupId, memberName) => {
    setGroups((prev) => prev.map((g) => g.id === groupId ? { ...g, members: g.members.filter((m) => m !== memberName) } : g));
    setExpenses((prev) => prev.map((e) => e.groupId === groupId ? { ...e, splitBetween: Array.isArray(e.splitBetween) ? e.splitBetween.filter((m) => m !== memberName) : e.splitBetween } : e));
  };

  const addExpense = (groupId, payload) => {
    const id = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2);
    const date = payload.date || new Date().toISOString().slice(0, 10);
    const expense = { id, groupId, date, ...payload };
    setExpenses((prev) => [expense, ...prev]);
    return id;
  };

  const getGroupById = (id) => groups.find((g) => g.id === id);

  const getExpensesByGroup = (groupId) => expenses.filter((e) => e.groupId === groupId);

  const getRecentExpenses = (limit = 5) => {
    return [...expenses]
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
      .slice(0, limit);
  };

  const value = useMemo(() => ({
    groups,
    expenses,
    addGroup,
    deleteGroup,
    deleteMember,
    addExpense,
    getGroupById,
    getExpensesByGroup,
    getRecentExpenses,
  }), [groups, expenses]);

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
};



