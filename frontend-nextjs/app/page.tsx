'use client';

import { useState, useEffect } from 'react';
import { api, Course } from '@/lib/api';
import CreateCourseForm from './components/CreateCourseForm';
import MessageContainer from './components/MessageContainer';

export default function Home() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      setLoading(true);
      const coursesList = await api.getCourses();
      setCourses(coursesList);
    } catch (error) {
      console.error('Error loading courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateSuccess = () => {
    // Show success message - wait a bit for MessageContainer to be ready
    setTimeout(() => {
      if (typeof window !== 'undefined' && window.showMessage) {
        window.showMessage('Course created successfully!');
      }
    }, 100);
    
    setShowCreateForm(false);
    // Reload courses to show the new one
    loadCourses();
  };

  const handleViewCourse = async (id: string) => {
    try {
      const course = await api.getCourse(id);
      setSelectedCourse(course);
      setShowCreateForm(false);
    } catch (error) {
      console.error('Error loading course:', error);
    }
  };

  return (
    <div className="container main-content">
      <div id="courses-page" className="page active">
        <div className="page-header">
          <h2>Courses</h2>
          <button
            className="btn btn-primary"
            onClick={() => {
              setShowCreateForm(true);
              setSelectedCourse(null);
            }}
          >
            + Create Course
          </button>
        </div>

        {showCreateForm && (
          <CreateCourseForm
            onSuccess={handleCreateSuccess}
            onCancel={() => setShowCreateForm(false)}
          />
        )}

        {selectedCourse && (
          <div id="course-detail" className="detail-container">
            <h3 data-cy="course-title">{selectedCourse.title}</h3>
            <p data-cy="course-description">
              {selectedCourse.description || 'No description'}
            </p>
            <div data-cy="course-teacher">
              {selectedCourse.teacher ? (
                <div className="card-meta">
                  👤 <strong>Teacher:</strong> {selectedCourse.teacher.name} (
                  {selectedCourse.teacher.email})
                </div>
              ) : (
                <div className="card-meta">No teacher assigned</div>
              )}
            </div>
            <button
              className="btn btn-secondary"
              onClick={() => setSelectedCourse(null)}
            >
              Back to List
            </button>
          </div>
        )}

        {!showCreateForm && !selectedCourse && (
          <div id="courses-list" className="card-grid">
            {loading ? (
              <div className="loading">Loading courses...</div>
            ) : courses.length === 0 ? (
              <div className="loading">No courses available</div>
            ) : (
              courses.map((course) => (
                <div
                  key={course.id}
                  className="card"
                  onClick={() => handleViewCourse(course.id)}
                >
                  <div className="card-title">{course.title}</div>
                  <div className="card-text">
                    {course.description || 'No description'}
                  </div>
                  <div className="card-meta">
                    👤 {course.teacher?.name || 'Unknown Teacher'}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
      <MessageContainer />
    </div>
  );
}
