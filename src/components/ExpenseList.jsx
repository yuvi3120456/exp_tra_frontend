const ExpenseList = ({ items }) => {
  if (!items?.length) return <p>No expenses yet.</p>;
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {items.map((ex) => (
        <li key={ex.id} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', padding: '8px 0' }}>
          <span>
            <strong>{ex.description}</strong> — paid by {ex.paidBy}
          </span>
          <span>₹{ex.amount.toFixed(2)}</span>
        </li>
      ))}
    </ul>
  );
};

export default ExpenseList;



