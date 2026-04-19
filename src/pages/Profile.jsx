import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../components/Navbar';
import { FiEdit2, FiMail, FiPhone, FiMapPin, FiAward, FiBook, FiSave, FiX, FiImage, FiCamera, FiUpload, FiUser } from 'react-icons/fi';

const Profile = ({ toggleSidebar }) => {
  const [isEditing, setIsEditing] = useState(false);
  const avatarInputRef = useRef(null);
  const coverInputRef = useRef(null);

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('eduvance_user');
    return saved ? JSON.parse(saved) : {
      name: "Ashish Sharma",
      role: "Developer",
      email: "ashish.sharma@example.com",
      phone: "+91 98765 43210",
      location: "Mumbai, India",
      avatar: "/hqdefault.jpg",
      cover: "/hqdefault.jpg"
    };
  });

  const [editForm, setEditForm] = useState({ ...user });

  useEffect(() => {
    localStorage.setItem('eduvance_user', JSON.stringify(user));
  }, [user]);

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("File is too large. Please select an image under 5MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditForm(prev => ({
          ...prev,
          [type]: reader.result
        }));
        if (!isEditing) setIsEditing(true);
      };
      reader.onerror = () => {
        alert("Failed to read file. Please try again.");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setUser({ ...editForm });
    setIsEditing(false);
    localStorage.setItem('eduvance_user', JSON.stringify(editForm));
    window.dispatchEvent(new Event('storage'));
  };

  const handleCancel = () => {
    setEditForm({ ...user });
    setIsEditing(false);
  };

  const triggerUpload = (ref) => {
    if (ref.current) {
        ref.current.click();
    }
  };

  const achievements = [
    { title: "Fast Learner", icon: <FiAward />, date: "2 days ago", color: "warning" },
    { title: "Course Ninja", icon: <FiBook />, date: "1 week ago", color: "success" },
    { title: "Top 1%", icon: <FiAward />, date: "Joined", color: "primary" },
  ];

  return (
    <div className="main-content">
      <Navbar onSearch={() => {}} toggleSidebar={toggleSidebar} />

      <div className="premium-card p-0 overflow-hidden mb-5 fade-in shadow-lg" style={{ borderRadius: '30px' }}>
        {/* Cover Image Section */}
        <div 
          className="position-relative" 
          style={{ 
            height: '320px', 
            backgroundImage: `linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.5)), url("${editForm.cover}")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transition: 'all 0.4s ease'
          }}
        >
          <input 
            type="file" 
            style={{ display: 'none' }} 
            ref={coverInputRef} 
            accept="image/*" 
            onChange={(e) => handleFileChange(e, 'cover')} 
          />
          
          <div className="position-absolute bottom-0 end-0 m-4">
            <button 
              className="btn btn-light btn-sm rounded-pill px-4 py-2 shadow-lg d-flex align-items-center gap-2 border-0 fw-bold transition-all hover-scale"
              onClick={() => triggerUpload(coverInputRef)}
              type="button"
            >
              <FiCamera className="text-primary" /> {isEditing ? "Change Cover" : "Edit Cover"}
            </button>
          </div>
        </div>

        {/* Profile Detail Section */}
        <div className="px-5 pb-5 position-relative">
          <div className="d-md-flex align-items-end gap-4" style={{ marginTop: '-100px' }}>
            <div className="position-relative">
              <img 
                src={editForm.avatar} 
                alt="Profile" 
                className="rounded-circle border border-5 border-white shadow-lg"
                style={{ width: '180px', height: '180px', objectFit: 'cover' }}
              />
              <input 
                type="file" 
                style={{ display: 'none' }} 
                ref={avatarInputRef} 
                accept="image/*" 
                onChange={(e) => handleFileChange(e, 'avatar')} 
              />
              <button 
                className={`position-absolute bottom-0 end-0 bg-primary text-white p-3 rounded-circle shadow border border-4 border-white d-flex align-items-center justify-content-center transition-all ${isEditing ? 'bg-success' : ''}`}
                onClick={() => triggerUpload(avatarInputRef)}
                style={{ width: '50px', height: '50px' }}
              >
                {isEditing ? <FiUpload fontSize="1.2rem" /> : <FiCamera fontSize="1.2rem" />}
              </button>
            </div>

            <div className="mt-3 flex-grow-1">
              <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
                <div className="flex-grow-1">
                  {isEditing ? (
                    <div className="row g-3 animate-slide-up">
                      <div className="col-12 col-md-6">
                        <label className="text-muted smaller fw-bold mb-1 opacity-75">DISPLAY NAME</label>
                        <input 
                          type="text" 
                          className="form-control form-control-lg fw-bold border-primary shadow-sm" 
                          value={editForm.name}
                          onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                          style={{ borderRadius: '12px' }}
                        />
                      </div>
                      <div className="col-12 col-md-6">
                        <label className="text-muted smaller fw-bold mb-1 opacity-75">PROFESSIONAL ROLE</label>
                        <input 
                          type="text" 
                          className="form-control form-control-lg text-muted shadow-sm" 
                          value={editForm.role}
                          onChange={(e) => setEditForm({...editForm, role: e.target.value})}
                          style={{ borderRadius: '12px' }}
                        />
                      </div>
                    </div>
                  ) : (
                    <>
                      <h1 className="fw-bold mb-1 text-dark display-5">{user.name}</h1>
                      <p className="text-muted mb-0 fs-5 fw-medium">{user.role}</p>
                    </>
                  )}
                </div>
                
                <div className="d-flex gap-2 align-self-center pt-md-4">
                  {isEditing ? (
                    <>
                      <button className="btn btn-success rounded-pill px-5 py-3 fw-bold d-flex align-items-center gap-2 shadow-sm border-0 transition-all hover-scale" onClick={handleSave}>
                        <FiSave /> Save Profile Changes
                      </button>
                      <button className="btn btn-light rounded-pill px-4 py-3 d-flex align-items-center gap-2 border-0 shadow-sm" onClick={handleCancel}>
                        <FiX /> Cancel
                      </button>
                    </>
                  ) : (
                    <button className="btn btn-primary rounded-pill px-5 py-3 fw-bold d-flex align-items-center gap-2 shadow-lg border-0 transition-all hover-scale" onClick={() => setIsEditing(true)}>
                      <FiEdit2 /> Edit Profile
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4 fade-in" style={{ animationDelay: '0.1s' }}>
        <div className="col-12 col-lg-4">
          <div className="premium-card p-4 h-100 shadow-sm border-0" style={{ borderRadius: '24px' }}>
            <h5 className="fw-bold mb-4 d-flex align-items-center gap-2 border-bottom pb-3">
              <span className="bg-primary bg-opacity-10 p-2 rounded-3 text-primary d-flex"><FiUser size={18} /></span>
              Contact Information
            </h5>
            <div className="d-flex flex-column gap-4">
              <div className="d-flex align-items-center gap-3">
                <div className="p-3 rounded-4 bg-light text-primary d-flex"><FiMail size={20} /></div>
                <div className="flex-grow-1">
                  <p className="text-muted smaller fw-bold mb-0 opacity-75">EMAIL ADDRESS</p>
                  {isEditing ? (
                    <input 
                      type="email" 
                      className="form-control border-primary mt-1" 
                      value={editForm.email}
                      onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                    />
                  ) : (
                    <p className="fw-bold mb-0 text-dark">{user.email}</p>
                  )}
                </div>
              </div>
              <div className="d-flex align-items-center gap-3">
                <div className="p-3 rounded-4 bg-light text-primary d-flex"><FiPhone size={20} /></div>
                <div className="flex-grow-1">
                  <p className="text-muted smaller fw-bold mb-0 opacity-75">PHONE NUMBER</p>
                  {isEditing ? (
                    <input 
                      type="text" 
                      className="form-control border-primary mt-1" 
                      value={editForm.phone}
                      onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                    />
                  ) : (
                    <p className="fw-bold mb-0 text-dark">{user.phone}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-8">
          <div className="premium-card p-4 h-100 shadow-sm border-0" style={{ borderRadius: '24px' }}>
            <h5 className="fw-bold mb-4 d-flex align-items-center gap-2 border-bottom pb-3">
              <span className="bg-success bg-opacity-10 p-2 rounded-3 text-success d-flex"><FiAward size={18} /></span>
              Learning Achievements
            </h5>
            <div className="row g-3">
              {achievements.map((ach, i) => (
                <div key={i} className="col-12 col-md-4">
                  <div className={`p-4 rounded-4 bg-${ach.color} bg-opacity-10 text-center border border-${ach.color} border-opacity-25 h-100 transition-all hover-up`}>
                    <div className={`text-${ach.color} fs-1 mb-2`}>{ach.icon}</div>
                    <h6 className="fw-bold mb-1">{ach.title}</h6>
                    <p className="text-muted smaller mb-0">{ach.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
