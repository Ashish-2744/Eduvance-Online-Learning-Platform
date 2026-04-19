import React from 'react';
import { useNavigate } from 'react-router-dom';
import { getCoursesWithProgress } from '../utils/courseHelper';
import Navbar from '../components/Navbar';
import { FiTrendingUp, FiActivity, FiCheckCircle, FiClock, FiStar, FiChevronDown, FiGlobe, FiAward, FiShield } from 'react-icons/fi';

const Dashboard = ({ toggleSidebar }) => {
  const navigate = useNavigate();
  const [activeFaq, setActiveFaq] = React.useState(null);
  const courses = getCoursesWithProgress();
  const activeCourses = courses.filter(c => c.progress > 0);

  const handleGlobalSearch = (term) => {
    if (term.trim()) {
      navigate(`/courses?search=${encodeURIComponent(term)}`);
    }
  };
  
  const stats = [
    { label: "InProgress", value: String(activeCourses.length), icon: <FiActivity />, color: "primary" },
    { label: "Completed", value: "12", icon: <FiCheckCircle />, color: "success" },
    { label: "Time Spent", value: "48h", icon: <FiClock />, color: "warning" },
    { label: "Certificates", value: "5", icon: <FiAward />, color: "info" }
  ];

  const testimonials = [
    { name: "Sarah Jenkins", role: "Software Engineer", text: "The courses here are top-notch. I transitioned from marketing to dev in 6 months!", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150" },
    { name: "Marcus Chen", role: "UI Designer", text: "EduVance's interface makes learning addictive. The production quality of videos is amazing.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150" }
  ];

  const faqs = [
    { q: "Are the certificates industry-recognized?", a: "Yes, our certificates are recognized by leading tech companies and can be added to your LinkedIn profile." },
    { q: "Can I access courses offline?", a: "Pro members can download lessons on our mobile app for offline viewing." },
    { q: "Do you offer job placement assistance?", a: "We have a dedicated career services cell that helps Pro members with resume building and interview prep." }
  ];

  return (
    <div className="main-content">
      <Navbar onSearch={handleGlobalSearch} toggleSidebar={toggleSidebar} />

      <div className="welcome-banner premium-card p-5 mb-5 text-white position-relative overflow-hidden fade-in shadow-lg border-0" 
        style={{ 
          background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
          borderRadius: '30px'
        }}
      >
        <div className="position-absolute" style={{ width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)', top: '-100px', right: '-100px', borderRadius: '50%' }}></div>
        
        <div className="position-relative z-index-1">
          <div className="d-flex align-items-center gap-2 mb-3">
             <span className="bg-white bg-opacity-25 px-3 py-1 rounded-pill small fw-bold">✨ Master New Skills</span>
          </div>
          <h1 className="fw-bold mb-3 text-white display-5">Elevate Your Career with EduVance.</h1>
          <p className="lead opacity-75 mb-4" style={{ maxWidth: '600px' }}>Join over 50,000 students worldwide learning high-income skills from industry experts. Your journey to excellence starts here.</p>
          <div className="d-flex gap-3 flex-wrap">
            <button className="btn btn-light rounded-pill px-5 py-3 fw-bold text-primary shadow-lg transition-all hover-scale" onClick={() => navigate('/courses')}>Explore All Courses</button>
            <button className="btn btn-white bg-opacity-10 text-white border-white border-opacity-25 rounded-pill px-4 py-3 fw-bold backdrop-blur" onClick={() => navigate('/profile')}>Your Learning Stats</button>
          </div>
        </div>
      </div>

      <div className="row g-4 mb-5 fade-in">
        <div className="col-12"><h4 className="fw-bold mb-0">Platform Highlights</h4></div>
        {stats.map((stat, i) => (
          <div key={i} className="col-6 col-lg-3">
            <div className="premium-card p-4 h-100 text-center shadow-sm border-0">
              <div className={`p-3 rounded-circle bg-${stat.color} bg-opacity-10 d-inline-block mb-3`}>
                <span className={`text-${stat.color} fs-3`}>{stat.icon}</span>
              </div>
              <h3 className="fw-bold mb-1 text-dark">{stat.value}</h3>
              <p className="text-muted small mb-0">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {activeCourses.length > 0 && (
        <div className="mb-5 fade-in">
          <h4 className="fw-bold mb-4 d-flex align-items-center gap-2">
            <FiActivity className="text-primary" /> Pick Up Where You Left Off
          </h4>
          <div className="row g-4">
            {activeCourses.map(course => (
              <div key={course.id} className="col-12 col-md-6">
                <div className="premium-card p-4 d-flex gap-4 align-items-center border-0 shadow-sm transition-all hover-up">
                  <img src={course.thumbnail} className="rounded-4" alt={course.title} style={{ width: '100px', height: '100px', objectFit: 'cover' }} />
                  <div className="flex-grow-1">
                    <h5 className="fw-bold mb-1">{course.title}</h5>
                    <div className="progress mb-2" style={{ height: '8px', borderRadius: '4px' }}>
                      <div className="progress-bar progress-bar-striped progress-bar-animated" style={{ width: `${course.progress}%` }}></div>
                    </div>
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="small text-muted fw-bold">{course.progress}%</span>
                      <button className="btn btn-primary btn-sm rounded-pill px-3" onClick={() => navigate(`/course/${course.id}`)}>Resume</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Testimonials */}
      <div className="mb-5 fade-in">
        <h4 className="fw-bold mb-4">What Our Scholars Say</h4>
        <div className="row g-4">
          {testimonials.map((t, i) => (
            <div key={i} className="col-12 col-md-6">
              <div className="testimonial-card">
                <div className="d-flex align-items-center gap-3 mb-3">
                  <img src={t.avatar} className="rounded-circle" width="50" height="50" alt={t.name} />
                  <div>
                    <h6 className="fw-bold mb-0">{t.name}</h6>
                    <p className="text-muted small mb-0">{t.role}</p>
                  </div>
                  <div className="ms-auto text-warning"><FiStar /><FiStar /><FiStar /><FiStar /><FiStar /></div>
                </div>
                <p className="fst-italic text-muted mb-0">"{t.text}"</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-5 fade-in">
        <h4 className="fw-bold mb-4">Frequently Asked Questions</h4>
        <div className="premium-card p-4 border-0 shadow-sm">
          {faqs.map((faq, i) => (
            <div key={i} className={`faq-item ${activeFaq === i ? 'active' : ''}`}>
              <div className="faq-question" onClick={() => setActiveFaq(activeFaq === i ? null : i)}>
                {faq.q} <FiChevronDown />
              </div>
              <div className="faq-answer">{faq.a}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="premium-card p-5 mb-5 bg-dark text-white text-center border-0 shadow-lg" style={{ borderRadius: '30px' }}>
        <h2 className="fw-bold mb-3">Ready to transform your future?</h2>
        <p className="lead opacity-75 mb-4">Join thousands of others starting their journey today.</p>
        <button className="btn btn-primary btn-lg rounded-pill px-5 fw-bold" onClick={() => navigate('/courses')}>Get Started Now</button>
      </div>

      <footer className="text-center text-muted pb-4">
        <p className="small">© 2026 EduVance Learning. All Rights Reserved.</p>
        <div className="d-flex justify-content-center gap-3">
          <FiGlobe /> <FiShield />
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
