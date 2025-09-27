const RecentExpenses = ({ items = [] }) => {
  return (
    <div className="card" style={{ height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <h3 style={{ margin: 0 }}>Recent Expenses</h3>
        <a href="#">View All</a>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {items.map((e) => (
          <div key={e.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 700 }}>{e.title} – ₹{e.amount.toFixed(2)}</div>
              <div className="subtle" style={{ fontSize: 12 }}>{e.group} • {e.paidBy} • Date: {e.date}</div>
            </div>
          </div>
        ))}
        {!items.length && <p className="subtle">No recent expenses.</p>}
      </div>
    </div>
  );
};

export default RecentExpenses;



