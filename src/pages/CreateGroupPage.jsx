import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import { useData } from '../context/DataContext.jsx';

const CreateGroupPage = () => {
  const { addGroup } = useData();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [memberInput, setMemberInput] = useState('');
  const [members, setMembers] = useState([]);

  const addMember = () => {
    const trimmed = memberInput.trim();
    if (!trimmed) return;
    if (members.includes(trimmed)) return;
    setMembers((prev) => [...prev, trimmed]);
    setMemberInput('');
  };

  const removeMember = (m) => {
    setMembers((prev) => prev.filter((x) => x !== m));
  };

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim() || members.length === 0) return;
    const id = addGroup(name.trim(), members);
    navigate(`/groups/${id}`);
  };

  return (
    <div>
      <Navbar />
      <div style={{ maxWidth: 720, margin: '24px auto', padding: '0 16px' }}>
        <h2>Create Group</h2>
        <form onSubmit={submit} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <label>Group Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Roommates" />
          </div>
          <div>
            <label>Add Members</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input value={memberInput} onChange={(e) => setMemberInput(e.target.value)} placeholder="Member name" onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addMember(); } }} />
              <button type="button" className="btn-secondary" onClick={addMember}>Add</button>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
              {members.map((m) => (
                <span key={m} className="chip" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 8px', borderRadius: 12, background: '#f1f5f9' }}>
                  {m}
                  <button type="button" className="btn-ghost" onClick={() => removeMember(m)}>×</button>
                </span>
              ))}
              {!members.length && <span className="subtle">No members added yet.</span>}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <button type="submit" disabled={!name.trim() || members.length === 0}>Create Group</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateGroupPage;





