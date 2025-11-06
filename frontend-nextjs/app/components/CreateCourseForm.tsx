'use client';

import { useState, useEffect } from 'react';
import { api, Teacher } from '@/lib/api';

interface CreateCourseFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export default function CreateCourseForm({
  onSuccess,
  onCancel,
}: CreateCourseFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [teacherId, setTeacherId] = useState('');
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Load teachers when component mounts
    loadTeachers();
  }, []);

  // Expose loading state for testing
  useEffect(() => {
    if (teachers.length > 0) {
      // Teachers loaded - add data attribute for testing
      const select = document.getElementById('course-teacher-id');
      if (select) {
        select.setAttribute('data-teachers-loaded', 'true');
      }
    }
  }, [teachers]);

  const loadTeachers = async () => {
    try {
      const teachersList = await api.getTeachers();
      setTeachers(teachersList);
    } catch (err) {
      console.error('Error loading teachers:', err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const result = await api.createCourse({
        title,
        description,
        teacher_id: teacherId,
      });
      console.log('Course created:', result);
      // Call onSuccess callback which will show message and reload courses
      onSuccess();
    } catch (err: any) {
      console.error('Error creating course:', err);
      setError(err.message || 'Error creating course');
      // Show error message
      if (typeof window !== 'undefined' && window.showMessage) {
        window.showMessage(err.message || 'Error creating course', 'error');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="create-course-form" className="form-container">
      <h3>Create New Course</h3>
      <form id="course-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="course-title">Title</label>
          <input
            type="text"
            id="course-title"
            name="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="course-description">Description</label>
          <textarea
            id="course-description"
            name="description"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="course-teacher-id">Teacher</label>
          <select
            id="course-teacher-id"
            name="teacher_id"
            value={teacherId}
            onChange={(e) => setTeacherId(e.target.value)}
            required
          >
            <option value="">Select a teacher...</option>
            {teachers.map((teacher) => (
              <option key={teacher.id} value={teacher.id}>
                {teacher.name} ({teacher.email})
              </option>
            ))}
          </select>
        </div>
        {error && <div style={{ color: 'var(--danger-color)' }}>{error}</div>}
        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Creating...' : 'Create Course'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

