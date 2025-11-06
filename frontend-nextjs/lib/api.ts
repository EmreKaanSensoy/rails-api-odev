const API_BASE_URL = 'http://localhost:3000/api/v1';

export interface Course {
  id: string;
  title: string;
  description?: string;
  teacher_id: string;
  teacher?: {
    id: string;
    name: string;
    email: string;
  };
  created_at?: string;
  updated_at?: string;
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  created_at?: string;
  updated_at?: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  created_at?: string;
  updated_at?: string;
}

class ApiService {
  private async request<T>(
    method: string,
    endpoint: string,
    data?: any
  ): Promise<T> {
    const options: RequestInit = {
      method,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
    };

    if (data) {
      options.body = JSON.stringify(data);
    }

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
      const json = await response.json();

      if (!response.ok) {
        throw new Error(
          json.error || `HTTP error! status: ${response.status}`
        );
      }

      return json;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Courses
  async getCourses(): Promise<Course[]> {
    return this.request<Course[]>('GET', '/courses');
  }

  async getCourse(id: string): Promise<Course> {
    return this.request<Course>('GET', `/courses/${id}`);
  }

  async createCourse(course: {
    title: string;
    description?: string;
    teacher_id: string;
  }): Promise<Course> {
    return this.request<Course>('POST', '/courses', { course });
  }

  async updateCourse(
    id: string,
    course: { title?: string; description?: string; teacher_id?: string }
  ): Promise<Course> {
    return this.request<Course>('PATCH', `/courses/${id}`, { course });
  }

  async deleteCourse(id: string): Promise<void> {
    return this.request<void>('DELETE', `/courses/${id}`);
  }

  // Teachers
  async getTeachers(): Promise<Teacher[]> {
    return this.request<Teacher[]>('GET', '/teachers');
  }

  async getTeacher(id: string): Promise<Teacher> {
    return this.request<Teacher>('GET', `/teachers/${id}`);
  }

  async createTeacher(teacher: {
    name: string;
    email: string;
  }): Promise<Teacher> {
    return this.request<Teacher>('POST', '/teachers', { teacher });
  }

  // Students
  async getStudents(): Promise<Student[]> {
    return this.request<Student[]>('GET', '/students');
  }

  async getStudent(id: string): Promise<Student> {
    return this.request<Student>('GET', `/students/${id}`);
  }

  async createStudent(student: {
    name: string;
    email: string;
  }): Promise<Student> {
    return this.request<Student>('POST', '/students', { student });
  }
}

export const api = new ApiService();

