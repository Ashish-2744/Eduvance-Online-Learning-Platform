import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import CourseListing from './pages/CourseListing';
import VideoPlayerPage from './pages/VideoPlayerPage';
import Settings from './pages/Settings';
import Profile from './pages/Profile';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <Router>
      <div className={`app-container ${isSidebarOpen ? 'sidebar-open' : ''}`}>
        <Sidebar isOpen={isSidebarOpen} closeSidebar={() => setIsSidebarOpen(false)} />
        <div className="main-wrapper">
          <Routes>
            <Route path="/" element={<Dashboard toggleSidebar={toggleSidebar} />} />
            <Route path="/courses" element={<CourseListing toggleSidebar={toggleSidebar} />} />
            <Route path="/search" element={<CourseListing toggleSidebar={toggleSidebar} />} />
            <Route path="/course/:id" element={<VideoPlayerPage toggleSidebar={toggleSidebar} />} />
            <Route path="/settings" element={<Settings toggleSidebar={toggleSidebar} />} />
            <Route path="/profile" element={<Profile toggleSidebar={toggleSidebar} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
