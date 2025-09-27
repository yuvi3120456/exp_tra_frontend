const StatCard = ({ icon, label, value, accent = 'default' }) => {
  const accentColor = accent === 'success' ? '#16a34a' : accent === 'warning' ? '#f59e0b' : 'var(--primary)';
  const bg = accent === 'success' ? '#ecfdf5' : accent === 'warning' ? '#fffbeb' : '#ecfeff';
  return (
    <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ width: 40, height: 40, borderRadius: 10, background: bg, display: 'grid', placeItems: 'center', color: accentColor }}>
        {icon}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <span className="subtle" style={{ fontSize: 12, fontWeight: 600 }}>{label}</span>
        <span style={{ fontSize: 20, fontWeight: 800 }}>{value}</span>
      </div>
    </div>
  );
};

export default StatCard;



