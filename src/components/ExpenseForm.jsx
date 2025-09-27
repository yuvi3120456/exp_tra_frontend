import { useState } from 'react';

const ExpenseForm = ({ members, onAdd }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [paidBy, setPaidBy] = useState('');
  const [splitBetween, setSplitBetween] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const toggleMember = (m) => {
    setSplitBetween((prev) =>
      prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m]
    );
  };

  const submit = (e) => {
    e.preventDefault();
    if (!description || !amount || !paidBy || splitBetween.length === 0) return;
    onAdd({ description, amount: Number(amount), paidBy, splitBetween, date });
    setDescription('');
    setAmount('');
    setPaidBy('');
    setSplitBetween([]);
    setDate(new Date().toISOString().slice(0, 10));
  };

  return (
    <form onSubmit={submit} className="card" style={{ marginBottom: 16 }}>
      <h4 style={{ marginTop: 0 }}>Add Expense</h4>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div>
          <label>Description</label>
          <input value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div>
          <label>Amount</label>
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </div>
        <div>
          <label>Paid By</label>
          <select value={paidBy} onChange={(e) => setPaidBy(e.target.value)}>
            <option value="">Select</option>
            {members.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>
        <div>
          <label>Split Between</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {members.map((m) => (
              <label key={m} style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                <input type="checkbox" checked={splitBetween.includes(m)} onChange={() => toggleMember(m)} />
                {m}
              </label>
            ))}
          </div>
        </div>
        <div>
          <label>Date</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
      </div>
      <button type="submit" style={{ marginTop: 12 }}>Add</button>
    </form>
  );
};

export default ExpenseForm;


