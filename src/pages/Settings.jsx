import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { FiUser, FiBell, FiShield, FiGlobe, FiMoon, FiChevronRight, FiArrowLeft, FiSave, FiLock, FiCheckCircle, FiRefreshCw } from 'react-icons/fi';
import { resetProgress } from '../utils/courseHelper';

const Settings = ({ toggleSidebar }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('list');
  const [saveStatus, setSaveStatus] = useState(false);

  // User Data State
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('eduvance_user');
    return saved ? JSON.parse(saved) : {
      name: "Ashish Sharma",
      email: "ashish.sharma@example.com",
      avatar: "/hqdefault.jpg"
    };
  });

  // Settings Preferences State
  const [prefs, setPrefs] = useState(() => {
    const saved = localStorage.getItem('eduvance_prefs');
    return saved ? JSON.parse(saved) : {
      notifications: { email: true, push: false, updates: true },
      language: 'English',
      theme: document.documentElement.getAttribute('data-theme') || 'light',
      glassIntensity: 12
    };
  });

  useEffect(() => {
    localStorage.setItem('eduvance_prefs', JSON.stringify(prefs));
    document.documentElement.setAttribute('data-theme', prefs.theme);
  }, [prefs]);

  const handleSave = () => {
    setSaveStatus(true);
    setTimeout(() => setSaveStatus(false), 2000);
  };

  const sections = [
    { id: 'profile', title: "Profile Settings", icon: <FiUser />, desc: "Update your personal information", path: "/profile" },
    { id: 'notifications', title: "Notifications", icon: <FiBell />, desc: "Manage your alert preferences" },
    { id: 'security', title: "Security", icon: <FiShield />, desc: "Change password and account safety" },
    { id: 'language', title: "Language & Region", icon: <FiGlobe />, desc: "Choose your preferred language" },
    { id: 'appearance', title: "Appearance", icon: <FiMoon />, desc: "Dark mode and theme settings" },
  ];

  const renderActiveView = () => {
    switch (activeTab) {
      case 'notifications':
        return (
          <div className="animate-slide-up p-4">
            <h5 className="fw-bold mb-4">Notification Preferences</h5>
            <div className="d-flex flex-column gap-4">
              <div className="d-flex justify-content-between align-items-center p-3 rounded-4 bg-light border-0">
                <div>
                  <h6 className="fw-bold mb-1">Email Notifications</h6>
                  <p className="text-muted small mb-0">Receive course updates and weekly newsletters</p>
                </div>
                <div className="form-check form-switch fs-4">
                  <input className="form-check-input" type="checkbox" checked={prefs.notifications.email} onChange={(e) => setPrefs({...prefs, notifications: {...prefs.notifications, email: e.target.checked}})} />
                </div>
              </div>
              <div className="d-flex justify-content-between align-items-center p-3 rounded-4 bg-light border-0">
                <div>
                  <h6 className="fw-bold mb-1">Push Notifications</h6>
                  <p className="text-muted small mb-0">Real-time alerts for messages and rewards</p>
                </div>
                <div className="form-check form-switch fs-4">
                  <input className="form-check-input" type="checkbox" checked={prefs.notifications.push} onChange={(e) => setPrefs({...prefs, notifications: {...prefs.notifications, push: e.target.checked}})} />
                </div>
              </div>
            </div>
          </div>
        );
      case 'security':
        return (
          <div className="animate-slide-up p-4">
            <h5 className="fw-bold mb-4">Account Security</h5>
            <div className="row g-3">
              <div className="col-12">
                <label className="text-muted small fw-bold mb-2">CURRENT PASSWORD</label>
                <input type="password" title="current-password" name="current-password" id="current-password" placeholder="••••••••" className="form-control" />
              </div>
              <div className="col-12 col-md-6">
                <label className="text-muted small fw-bold mb-2">NEW PASSWORD</label>
                <input type="password" title="new-password" name="new-password" id="new-password" placeholder="Enter new password" className="form-control" />
              </div>
              <div className="col-12 col-md-6">
                <label className="text-muted small fw-bold mb-2">CONFIRM NEW PASSWORD</label>
                <input type="password" title="confirm-password" name="confirm-password" id="confirm-password" placeholder="Confirm new password" className="form-control" />
              </div>
              <div className="col-12 mt-4">
                <button className="btn btn-primary rounded-pill px-5 fw-bold d-flex align-items-center gap-2" onClick={handleSave}>
                  <FiLock /> Update Password
                </button>
              </div>
            </div>
          </div>
        );
      case 'language':
        return (
          <div className="animate-slide-up text-center py-4 p-4">
             <h5 className="fw-bold mb-4 text-start">Language & Region</h5>
             <select className="form-select form-select-lg rounded-4 shadow-sm border-0 bg-light p-3" value={prefs.language} onChange={(e) => setPrefs({...prefs, language: e.target.value})}>
                <option value="English">English (United States)</option>
                <option value="Hindi">Hindi (Official)</option>
                <option value="Spanish">Español</option>
                <option value="French">Français</option>
             </select>
             <p className="text-muted mt-4 small">Note: Selecting a language will translate the entire platform interface.</p>
          </div>
        );
      case 'appearance':
        return (
          <div className="animate-slide-up p-4">
            <h5 className="fw-bold mb-4">Appearance Settings</h5>
            <div className="p-4 rounded-4 bg-light mb-4">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <h6 className="fw-bold mb-1">Dark Mode</h6>
                  <p className="text-muted small mb-0">Switch to a dark theme for lower eye strain</p>
                </div>
                <div className="form-check form-switch fs-4">
                  <input className="form-check-input" type="checkbox" checked={prefs.theme === 'dark'} onChange={(e) => setPrefs({...prefs, theme: e.target.checked ? 'dark' : 'light'})} />
                </div>
              </div>
              <hr />
              <div className="mt-4">
                <h6 className="fw-bold mb-3 d-flex justify-content-between">
                   Glassmorphism Intensity 
                  <span className="text-primary">{prefs.glassIntensity}px</span>
                </h6>
                <input type="range" className="form-range" min="0" max="30" value={prefs.glassIntensity} onChange={(e) => setPrefs({...prefs, glassIntensity: parseInt(e.target.value)})} />
              </div>
              <hr className="my-4" />
              <div>
                <h6 className="fw-bold mb-1 text-danger">Reset Application Data</h6>
                <p className="text-muted small mb-3">This will clear your course progress and app settings.</p>
                <button 
                  className="btn btn-outline-danger rounded-pill px-4 fw-bold d-flex align-items-center gap-2"
                  onClick={() => {
                    if(window.confirm("Are you sure you want to reset all courses and progress?")) {
                      resetProgress();
                    }
                  }}
                >
                  <FiRefreshCw /> Reset All Progress
                </button>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="d-flex flex-column gap-2 animate-slide-up p-2">
            {sections.map((section, index) => (
              <div 
                key={section.id} 
                className={`p-4 d-flex align-items-center gap-4 cursor-pointer transition-all hover-light ${index !== sections.length - 1 ? 'border-bottom' : ''}`} 
                onClick={() => section.path ? navigate(section.path) : setActiveTab(section.id)}
              >
                <div className="p-3 rounded-circle bg-primary bg-opacity-10 text-primary fs-4 transition-all section-icon">
                  {section.icon}
                </div>
                <div className="flex-grow-1">
                  <h6 className="fw-bold mb-1 text-dark">{section.title}</h6>
                  <p className="text-muted small mb-0">{section.desc}</p>
                </div>
                <FiChevronRight className="text-muted fs-4" />
              </div>
            ))}
          </div>
        );
    }
  };

  return (
    <div className="main-content">
      <Navbar onSearch={() => {}} toggleSidebar={toggleSidebar} />
      
      <div className="mb-5 fade-in d-flex justify-content-between align-items-end flex-wrap gap-3">
        <div>
          {activeTab !== 'list' ? (
            <button className="btn btn-link text-primary p-0 mb-3 text-decoration-none fw-bold d-flex align-items-center gap-2" onClick={() => setActiveTab('list')}>
              <FiArrowLeft /> Back to Settings
            </button>
          ) : null}
          <h2 className="fw-bold mb-1 display-6">Settings</h2>
          <p className="text-muted fs-5">Personalize your learning experience</p>
        </div>
        {activeTab !== 'list' && activeTab !== 'profile' && activeTab !== 'security' && (
           <button className={`btn ${saveStatus ? 'btn-success' : 'btn-primary'} rounded-pill px-5 py-2 fw-bold d-flex align-items-center gap-2 shadow-lg transition-all border-0`} onClick={handleSave}>
             {saveStatus ? <><FiCheckCircle /> Saved!</> : <><FiSave /> Save Preferences</>}
           </button>
        )}
      </div>

      <div className="row g-4 fade-in">
        <div className="col-12 col-lg-8">
          <div className="premium-card p-0 shadow-lg border-0 overflow-hidden" style={{ borderRadius: '24px' }}>
            {renderActiveView()}
          </div>
        </div>
        
        <div className="col-12 col-lg-4">
          <div className="premium-card p-4 bg-primary text-white text-center h-100 d-flex flex-column align-items-center justify-content-center border-0 shadow-lg position-relative overflow-hidden" style={{ borderRadius: '24px' }}>
            <div className="position-absolute top-0 start-0 w-100 h-100 opacity-25" style={{ background: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            <div className="mb-4 position-relative">
              <img 
                src={user.avatar} 
                alt="Profile" 
                className="rounded-circle border border-4 border-white shadow-lg"
                style={{ width: '120px', height: '120px', objectFit: 'cover' }}
              />
              <div className="position-absolute bottom-0 end-0 bg-success p-2 rounded-circle border border-3 border-white"></div>
            </div>
            <h4 className="fw-bold mb-1 position-relative text-white">{user.name}</h4>
            <p className="opacity-75 small mb-4 position-relative">{user.email}</p>
            <button className="btn btn-light w-100 rounded-pill fw-bold text-primary shadow-sm position-relative py-2" onClick={() => navigate('/profile')}>Edit Account Information</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
