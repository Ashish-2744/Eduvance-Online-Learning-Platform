import React from 'react';
import { Link } from 'react-router-dom';
import { FiClock, FiPlayCircle } from 'react-icons/fi';

const CourseCard = ({ course }) => {
  return (
    <div className="premium-card h-100">
      <div className="position-relative">
        <img 
          src={course.thumbnail} 
          className="card-img-top" 
          alt={course.title} 
          style={{ height: '180px', objectFit: 'cover' }}
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=800' }}
        />
        <div className="position-absolute top-0 end-0 m-3 badge bg-white text-primary rounded-pill px-3 py-2 shadow-sm">
          {course.category}
        </div>
      </div>
      <div className="card-body p-4">
        <h5 className="card-title fw-bold mb-2">{course.title}</h5>
        <p className="text-muted small mb-3">by {course.instructor}</p>
        
        <div className="d-flex align-items-center gap-3 mb-4 text-muted small">
          <span className="d-flex align-items-center gap-1"><FiClock /> {course.duration}</span>
          <span className="d-flex align-items-center gap-1"><FiPlayCircle /> {course.lessons} Lessons</span>
        </div>

        {course.progress > 0 ? (
          <div className="progress-section">
            <div className="d-flex justify-content-between mb-1 small">
              <span className="fw-medium">Progress</span>
              <span>{course.progress}%</span>
            </div>
            <div className="progress">
              <div className="progress-bar" style={{ width: `${course.progress}%` }}></div>
            </div>
          </div>
        ) : (
          <div className="d-flex align-items-center justify-content-between mt-auto">
            <span className="fw-bold fs-5 text-primary">₹3,999</span>
            <Link to={`/course/${course.id}`} className="btn btn-primary rounded-pill px-4">Start Learning</Link>
          </div>
        )}

        {course.progress > 0 && (
          <Link to={`/course/${course.id}`} className="btn btn-outline-primary btn-sm w-100 rounded-pill mt-3">Continue</Link>
        )}
      </div>
    </div>
  );
};

export default CourseCard;
