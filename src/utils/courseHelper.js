import { courses as baseCourses } from '../data/courses';

export const getStoredProgress = () => {
  const saved = localStorage.getItem('eduvance_progress');
  return saved ? JSON.parse(saved) : {};
};

export const saveProgress = (courseId, progress) => {
  const currentProgress = getStoredProgress();
  currentProgress[courseId] = progress;
  localStorage.setItem('eduvance_progress', JSON.stringify(currentProgress));
};

export const resetProgress = () => {
  localStorage.removeItem('eduvance_progress');
  localStorage.removeItem('eduvance_user');
  localStorage.removeItem('eduvance_prefs');
  window.dispatchEvent(new Event('storage'));
  window.location.reload(); // Refresh to show reset state
};

export const getCoursesWithProgress = () => {
  const progressData = getStoredProgress();
  return baseCourses.map(course => ({
    ...course,
    progress: progressData[course.id] !== undefined ? progressData[course.id] : course.progress
  }));
};
