const API_BASE_URL = 'http://localhost:3000/api/v1';

// Helper function to show messages
function showMessage(message, type = 'success') {
    const container = document.getElementById('message-container');
    const messageEl = document.createElement('div');
    messageEl.className = `message ${type}`;
    if (type === 'success') {
        messageEl.classList.add('success-message');
    }
    messageEl.textContent = message;
    messageEl.setAttribute('data-cy', 'success-message');
    container.appendChild(messageEl);

    // Auto remove after 5 seconds
    setTimeout(() => {
        messageEl.remove();
    }, 5000);
}

// API Functions
const api = {
    async request(method, endpoint, data = null) {
        const options = {
            method: method,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        };

        if (data) {
            options.body = JSON.stringify(data);
        }

        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
            const json = await response.json();
            
            if (!response.ok) {
                throw new Error(json.error || `HTTP error! status: ${response.status}`);
            }
            
            return json;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    },

    // Courses
    async getCourses() {
        return this.request('GET', '/courses');
    },

    async getCourse(id) {
        return this.request('GET', `/courses/${id}`);
    },

    async createCourse(course) {
        return this.request('POST', '/courses', { course });
    },

    async updateCourse(id, course) {
        return this.request('PATCH', `/courses/${id}`, { course });
    },

    async deleteCourse(id) {
        return this.request('DELETE', `/courses/${id}`);
    },

    // Students
    async getStudents() {
        return this.request('GET', '/students');
    },

    async getStudent(id) {
        return this.request('GET', `/students/${id}`);
    },

    async createStudent(student) {
        return this.request('POST', '/students', { student });
    },

    // Teachers
    async getTeachers() {
        return this.request('GET', '/teachers');
    },

    async getTeacher(id) {
        return this.request('GET', `/teachers/${id}`);
    },

    async createTeacher(teacher) {
        return this.request('POST', '/teachers', { teacher });
    },

    // Enrollments
    async createEnrollment(courseId, studentId) {
        return this.request('POST', `/courses/${courseId}/enrollments`, {
            enrollment: { student_id: studentId }
        });
    },

    // Reviews
    async getReviews(courseId) {
        return this.request('GET', `/courses/${courseId}/reviews`);
    },

    async createReview(courseId, review) {
        return this.request('POST', `/courses/${courseId}/reviews`, { review });
    }
};

