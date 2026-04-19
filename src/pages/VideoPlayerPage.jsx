import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCoursesWithProgress, saveProgress } from '../utils/courseHelper';
import { FiChevronLeft, FiPlay, FiCheckCircle, FiLock, FiDownload, FiMessageSquare, FiInfo, FiMenu } from 'react-icons/fi';

const VideoPlayerPage = ({ toggleSidebar }) => {
  const { id } = useParams();
  const courses = getCoursesWithProgress();
  const course = courses.find(c => c.id === parseInt(id));
  const [currentLesson, setCurrentLesson] = useState(course?.curriculum[0]);

  const handleLessonSelect = (lesson, index) => {
    // Basic logic: update progress based on lesson index
    const newProgress = Math.round(((index + 1) / course.curriculum.length) * 100);
    if (newProgress > course.progress) {
      saveProgress(course.id, newProgress);
    }
    setCurrentLesson(lesson);
  };

  if (!course) return <div className="p-5 text-center">Course not found. <Link to="/">Go back</Link></div>;

  return (
    <div className="main-content">
      <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-3">
        <div className="d-flex align-items-center gap-3">
          <button className="btn d-lg-none p-0 border-0" onClick={toggleSidebar}>
            <FiMenu size={24} />
          </button>
          <Link to="/courses" className="btn btn-light rounded-circle p-2 shadow-sm"><FiChevronLeft fontSize="1.2rem" /></Link>
          <div>
            <h5 className="fw-bold mb-0">{course.title}</h5>
            <p className="text-muted small mb-0 d-none d-sm-block">{currentLesson?.title}</p>
          </div>
        </div>
        <div className="d-flex gap-2">
           <button className="btn btn-primary btn-sm rounded-pill px-3">Next Lesson</button>
        </div>
      </div>

      <div className="row g-4">
        {/* Main Video Area */}
        <div className="col-12 col-lg-8">
          <div className="premium-card bg-black position-relative overflow-hidden mb-4 shadow-lg" style={{ paddingTop: '56.25%', borderRadius: '24px' }}>
            <video 
              key={currentLesson?.video}
              className="position-absolute top-0 start-0 w-100 h-100"
              controls
              autoPlay
              poster={course.thumbnail}
            >
              <source src={currentLesson?.video} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          <div className="premium-card p-4">
            <ul className="nav nav-pills mb-4 gap-2" id="courseTab" role="tablist">
              <li className="nav-item">
                <button className="nav-link active rounded-pill px-4" data-bs-toggle="pill">Overview</button>
              </li>
              <li className="nav-item">
                <button className="nav-link rounded-pill px-4" data-bs-toggle="pill">Resources</button>
              </li>
              <li className="nav-item">
                <button className="nav-link rounded-pill px-4" data-bs-toggle="pill">Q&A</button>
              </li>
            </ul>
            <div className="tab-content border-top pt-4">
              <div className="tab-pane fade show active">
                <h5 className="fw-bold mb-3">About this lesson</h5>
                <p className="text-muted mb-4">In this section, we dive deep into the fundamental concepts of {currentLesson?.title}. We'll explore best practices and common pitfalls when working with these tools in a production environment.</p>
                <div className="d-flex gap-3">
                  <div className="premium-card p-3 flex-grow-1 bg-light border-0">
                    <FiInfo className="text-primary mb-2" />
                    <p className="small mb-0">Learn the Core Concepts</p>
                  </div>
                  <div className="premium-card p-3 flex-grow-1 bg-light border-0">
                    <FiDownload className="text-primary mb-2" />
                    <p className="small mb-0">Project Assets (.zip)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lesson Sidebar */}
        <div className="col-12 col-lg-4">
          <div className="premium-card h-100">
            <div className="p-4 border-bottom">
              <h6 className="fw-bold mb-2">Course Content</h6>
              <div className="d-flex justify-content-between small text-muted">
                <span>{course.curriculum.length} Lessons</span>
                <span>{course.duration} total</span>
              </div>
              <div className="progress mt-3" style={{ height: '4px' }}>
                <div className="progress-bar" style={{ width: `${course.progress}%` }}></div>
              </div>
            </div>
            <div className="lesson-list overflow-auto" style={{ maxHeight: '600px' }}>
              {course.curriculum.map((lesson, index) => (
                <div 
                  key={lesson.id} 
                  className={`p-3 d-flex align-items-center gap-3 cursor-pointer transition-all ${currentLesson?.id === lesson.id ? 'bg-primary bg-opacity-10 border-start border-primary border-4' : 'border-bottom'}`}
                  onClick={() => handleLessonSelect(lesson, index)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className={`p-2 rounded-circle ${currentLesson?.id === lesson.id ? 'bg-primary text-white' : 'bg-light text-muted'}`}>
                    {index === 0 ? <FiCheckCircle /> : <FiPlay />}
                  </div>
                  <div className="flex-grow-1">
                    <p className={`mb-0 small fw-bold ${currentLesson?.id === lesson.id ? 'text-primary' : ''}`}>{lesson.title}</p>
                    <span className="text-muted smaller" style={{ fontSize: '0.75rem' }}>{lesson.duration}</span>
                  </div>
                  {index > 2 && <FiLock className="text-muted opacity-50" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayerPage;
