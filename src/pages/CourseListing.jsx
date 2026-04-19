import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getCoursesWithProgress } from '../utils/courseHelper';
import CourseCard from '../components/CourseCard';
import Navbar from '../components/Navbar';
import { FiFilter, FiChevronDown, FiSearch, FiSliders } from 'react-icons/fi';

const CourseListing = ({ toggleSidebar }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const courses = getCoursesWithProgress();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortBy, setSortBy] = useState('Newest');
  
  const [isSortOpen, setIsSortOpen] = useState(false);

  useEffect(() => {
    const query = searchParams.get('search');
    if (query !== null) {
      setSearchTerm(query);
    }
  }, [searchParams]);

  const categories = ['All', 'Design', 'Development', 'Data Science', 'Business', 'Photography', 'Marketing', 'Music'];
  const sortOptions = ['Newest', 'Alphabetical', 'Lessons (High-Low)', 'Lessons (Low-High)'];

  const filteredCourses = courses
    .filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'All' || course.category === categoryFilter;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'Alphabetical') return a.title.localeCompare(b.title);
      if (sortBy === 'Lessons (High-Low)') return b.lessons - a.lessons;
      if (sortBy === 'Lessons (Low-High)') return a.lessons - b.lessons;
      if (sortBy === 'Newest') return b.id - a.id;
      return 0;
    });

  return (
    <div className="main-content">
      <Navbar onSearch={setSearchTerm} toggleSidebar={toggleSidebar} />
      
      <div className="fade-in mb-5">
        <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-4">
          <div>
            <h2 className="fw-bold mb-1">Learning Portal</h2>
            <p className="text-muted mb-0">Discover your next skill from {courses.length} courses</p>
          </div>
          
          <div className="position-relative">
            <button 
              className={`btn btn-white premium-card py-2 px-4 rounded-pill border-0 shadow-sm d-flex align-items-center gap-2 transition-all ${isSortOpen ? 'scale-up shadow-md' : ''}`}
              onClick={() => setIsSortOpen(!isSortOpen)}
              style={{ minWidth: '160px' }}
            >
              <FiSliders className="text-primary" />
              <span className="small fw-bold">{sortBy}</span>
              <FiChevronDown className={`ms-auto transition-all ${isSortOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isSortOpen && (
              <div className="sort-dropdown-menu animate-slide-up">
                <p className="text-muted smaller fw-bold px-3 mb-2 mt-1 text-uppercase tracking-wider">Sort Result By</p>
                {sortOptions.map(opt => (
                  <button 
                    key={opt}
                    className={`dropdown-item rounded-3 py-2 px-3 mb-1 ${sortBy === opt ? 'active bg-primary shadow-sm' : ''}`}
                    onClick={() => {
                      setSortBy(opt);
                      setIsSortOpen(false);
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Improved Category Chips (Horizontal Scroll) */}
        <div className="category-chips-container">
          {categories.map(cat => (
            <button
              key={cat}
              className={`category-chip ${categoryFilter === cat ? 'active' : ''}`}
              onClick={() => setCategoryFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="row g-4 fade-in" style={{ zIndex: 1 }}>
        {filteredCourses.map(course => (
          <div key={course.id} className="col-12 col-md-6 col-lg-4">
            <CourseCard course={course} />
          </div>
        ))}
        {filteredCourses.length === 0 && (
          <div className="col-12 text-center py-5">
            <div className="bg-light p-5 rounded-circle d-inline-block mb-4">
              <FiSearch size={60} className="text-muted opacity-50" />
            </div>
            <h3 className="fw-bold">No results found</h3>
            <p className="text-muted">We couldn't find any courses matching your selection.</p>
            <button 
              className="btn btn-primary rounded-pill mt-3 px-5 py-2 fw-bold shadow-lg" 
              onClick={() => {setCategoryFilter('All'); setSearchTerm('');}}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseListing;
