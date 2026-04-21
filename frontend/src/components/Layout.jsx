import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const doLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="bg">
      <div className="appShell">
        <header className="topbar">
          <div className="brand">
            <Link to="/dashboard">Alumni Engagement Platform</Link>
          </div>
          <nav className="nav">
            {user ? (
              <>
                <NavLink to="/dashboard">Dashboard</NavLink>
                <NavLink to="/events">Events</NavLink>
                {user.role !== 'admin' && <NavLink to="/alumni-search">Alumni Search</NavLink>}
                <NavLink to="/chat">Chat</NavLink>
                {user.role === 'alumni' && <NavLink to="/contribution-status">Contributions</NavLink>}
                {user.role === 'admin' && <NavLink to="/admin/contribution">Admin</NavLink>}
                <button className="linkBtn" onClick={doLogout}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login">Login</NavLink>
                <NavLink to="/register">Register</NavLink>
              </>
            )}
          </nav>
        </header>
        <main className="container">{children}</main>
      </div>
    </div>
  );
}


