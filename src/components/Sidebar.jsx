import React from 'react';
import { NavLink } from 'react-router-dom';
import { FiHome, FiBook, FiSearch, FiUser, FiSettings, FiLogOut, FiX } from 'react-icons/fi';

const Sidebar = ({ isOpen, closeSidebar }) => {
  return (
    <>
      <div className={`sidebar glass-effect ${isOpen ? 'show' : ''}`}>
        <div className="d-flex align-items-center justify-content-between mb-5 px-3">
          <div className="d-flex align-items-center">
            <div className="bg-primary rounded-3 p-2 me-2">
              <FiBook className="text-white fs-4" />
            </div>
            <h4 className="fw-bold mb-0 text-primary">EduVance</h4>
          </div>
          <button className="btn d-lg-none p-0 border-0" onClick={closeSidebar}>
            <FiX size={24} />
          </button>
        </div>

        <nav className="flex-grow-1">
          <NavLink to="/" onClick={closeSidebar} className={({ isActive }) => `nav-link-custom ${isActive ? 'active' : ''}`}>
            <FiHome /> Dashboard
          </NavLink>
          <NavLink to="/courses" onClick={closeSidebar} className={({ isActive }) => `nav-link-custom ${isActive ? 'active' : ''}`}>
            <FiBook /> All Courses
          </NavLink>
          <NavLink to="/search" onClick={closeSidebar} className={({ isActive }) => `nav-link-custom ${isActive ? 'active' : ''}`}>
            <FiSearch /> Search
          </NavLink>
          <NavLink to="/profile" onClick={closeSidebar} className={({ isActive }) => `nav-link-custom ${isActive ? 'active' : ''}`}>
            <FiUser /> Profile
          </NavLink>
        </nav>

        <div className="mt-5 border-top pt-4 px-2">
          <NavLink to="/settings" onClick={closeSidebar} className={({ isActive }) => `nav-link-custom ${isActive ? 'active' : ''}`}>
            <FiSettings /> Settings
          </NavLink>
          
          <div className="premium-card p-3 mt-4 bg-primary text-white border-0 shadow-lg position-relative overflow-hidden" style={{ borderRadius: '16px' }}>
            <div className="position-absolute top-0 end-0 p-2 opacity-25">
               <FiBook size={40} />
            </div>
            <p className="fw-bold mb-1 small">Upgrade to Pro</p>
            <p className="smaller mb-3 opacity-75" style={{ fontSize: '0.7rem' }}>Get unlimited access to all premium courses</p>
            <button className="btn btn-light btn-sm w-100 rounded-pill fw-bold text-primary shadow-sm" style={{ fontSize: '0.75rem' }}>Go Pro</button>
          </div>

          <button 
            onClick={() => {
              if(window.confirm("Are you sure you want to logout?")) {
                localStorage.removeItem('eduvance_user');
                localStorage.removeItem('eduvance_prefs');
                localStorage.removeItem('eduvance_progress');
                window.location.href = '/';
              }
            }} 
            className="nav-link-custom text-danger border-0 bg-transparent w-100 text-start mt-4"
          >
            <FiLogOut /> Logout
          </button>
        </div>
      </div>
      {isOpen && <div className="sidebar-overlay d-lg-none" onClick={closeSidebar}></div>}
    </>
  );
};

export default Sidebar;
