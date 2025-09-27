import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Avatar from './Avatar.jsx';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { pathname } = useLocation();
  return (
    <nav>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Link to="/" style={{ fontWeight: 800, color: '#0f766e' }}>SplitWise</Link>
          <div className="nav">
            <Link className={pathname === '/' ? 'active' : ''} to="/">Dashboard</Link>
            <Link className={pathname.startsWith('/groups') ? 'active' : ''} to="/groups">Groups</Link>
            <Link className={pathname === '/expenses' ? 'active' : ''} to="/expenses">All Expenses</Link>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Link to="/settle" className="btn-ghost">Settle Up</Link>
          {isAuthenticated ? (
            <>
              <span className="muted">{user?.name || user?.email}</span>
              <Avatar name={user?.name || user?.email || 'User'} />
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;


