import { useMemo } from 'react';
import Navbar from '../components/Navbar.jsx';
import StatCard from '../components/StatCard.jsx';
import GroupCard from '../components/GroupCard.jsx';
import { useData } from '../context/DataContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const Dashboard = () => {
  const { groups, expenses } = useData();
  const { user } = useAuth();

  const totalSpent = useMemo(() => {
    return expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  }, [expenses]);

  const amountToBePaid = useMemo(() => {
    // Placeholder: real settlement logic not implemented yet
    return 0;
  }, [expenses, groups]);

  return (
    <div>
      <Navbar />
      <div style={{ maxWidth: 900, margin: '24px auto', padding: '0 16px' }}>
        <div style={{ marginBottom: 16 }}>
          <h2 style={{ margin: 0 }}>Welcome back{(user?.name || user?.email) ? `, ${user?.name || user?.email}` : ''}!</h2>
          <p className="subtle" style={{ marginTop: 4 }}>Here’s a quick overview of your activity</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginBottom: 24 }}>
          <StatCard icon={<span>💸</span>} label="Total Spent" value={`₹${totalSpent.toFixed(2)}`} />
          <StatCard icon={<span>👥</span>} label="Total Groups" value={groups.length} accent="success" />
          <StatCard icon={<span>📥</span>} label="Amount To Be Paid" value={`₹${amountToBePaid.toFixed(2)}`} accent="warning" />
        </div>

        <h3 style={{ marginTop: 0 }}>Your Groups</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
          {groups.map((g) => (
            <GroupCard key={g.id} group={g} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;


