import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiBell, FiMessageSquare, FiMenu, FiMoon, FiSun } from 'react-icons/fi';

const Navbar = ({ onSearch, toggleSidebar }) => {
  const [userName, setUserName] = useState("Ashish Sharma");
  const [userAvatar, setUserAvatar] = useState("/hqdefault.jpg");
  const [userRole, setUserRole] = useState("Developer");
  const [isDarkMode, setIsDarkMode] = useState(document.documentElement.getAttribute('data-theme') === 'dark');

  useEffect(() => {
    const loadUser = () => {
      const saved = localStorage.getItem('eduvance_user');
      if (saved) {
        const user = JSON.parse(saved);
        setUserName(user.name);
        setUserAvatar(user.avatar);
        if (user.role) setUserRole(user.role);
      }
    };

    loadUser();
    window.addEventListener('storage', loadUser);
    return () => window.removeEventListener('storage', loadUser);
  }, []);

  const toggleTheme = () => {
    const newTheme = isDarkMode ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    setIsDarkMode(!isDarkMode);
    localStorage.setItem('eduvance_theme', newTheme);
  };

  return (
    <div className="d-flex align-items-center justify-content-between mb-4 glass-effect p-3 rounded-4">
      <div className="d-flex align-items-center gap-3 flex-grow-1">
        <button className="btn d-lg-none p-0 border-0 me-2" onClick={toggleSidebar}>
          <FiMenu size={24} />
        </button>
        
        <div className="search-bar position-relative w-100" style={{ maxWidth: '400px' }}>
          <FiSearch className="position-absolute head-search-icon" style={{ left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
          <input
            type="text"
            className="form-control border-0 bg-light rounded-pill px-5"
            placeholder="Search courses..."
            onChange={(e) => onSearch(e.target.value)}
            style={{ height: '40px' }}
          />
        </div>
      </div>

      <div className="nav-actions d-flex align-items-center gap-2 gap-md-3">
        <button className="btn btn-light rounded-circle p-2" onClick={toggleTheme}>
          {isDarkMode ? <FiSun /> : <FiMoon />}
        </button>
        <button className="btn btn-light rounded-circle p-2 position-relative d-none d-sm-block">
          <FiBell fontSize="1.1rem" />
          <span className="position-absolute shadow-sm border border-white" style={{ top: '8px', right: '8px', width: '8px', height: '8px', backgroundColor: '#ef4444', borderRadius: '50%' }}></span>
        </button>
        <Link to="/profile" className="user-profile ms-2 d-flex align-items-center gap-2 cursor-pointer text-decoration-none">
          <img
            src={userAvatar}
            alt="User"
            className="rounded-circle border border-2 border-primary border-opacity-25"
            style={{ width: '40px', height: '40px', objectFit: 'cover' }}
          />
          <div className="d-none d-md-block">
            <p className="mb-0 fw-bold text-dark" style={{ fontSize: '0.85rem' }}>{userName}</p>
            <p className="mb-0 text-muted" style={{ fontSize: '0.7rem' }}>{userRole}</p>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
