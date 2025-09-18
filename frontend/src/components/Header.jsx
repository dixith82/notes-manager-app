cat > src/components/Header.jsx << 'EOF'
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="container">
        <Link to="/dashboard" className="logo">
          📝 Notes Manager
        </Link>
        
        <nav className="nav">
          {user.isAdmin && (
            <Link to="/admin" className="nav-link">
              Admin Dashboard
            </Link>
          )}
          <span className="user-email">{user.email}</span>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
EOF