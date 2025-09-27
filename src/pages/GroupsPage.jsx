import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import { useData } from '../context/DataContext.jsx';
import GroupCard from '../components/GroupCard.jsx';

const GroupsPage = () => {
  const { groups } = useData();
  return (
    <div>
      <Navbar />
      <div className="container page">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ margin: 0 }}>Groups</h2>
          <Link to="/groups/create" className="btn-secondary">Create Group</Link>
        </div>
        <div className="grid grid-cols-auto">
          {groups.map((g) => (
            <GroupCard key={g.id} group={g} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default GroupsPage;


