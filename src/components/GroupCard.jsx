import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext.jsx';

const GroupCard = ({ group }) => {
  const { deleteGroup } = useData();
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h4 style={{ marginTop: 0 }}>{group.name}</h4>
        <button className="btn-secondary" onClick={() => deleteGroup(group.id)}>Delete</button>
      </div>
      <p style={{ margin: '8px 0' }}>Members: {group.members.join(', ')}</p>
      <div style={{ display: 'flex', gap: 8 }}>
        <Link className="btn-ghost" to={`/groups/${group.id}`}>View Details</Link>
      </div>
    </div>
  );
};

export default GroupCard;


