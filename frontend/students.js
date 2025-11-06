// Students Page Logic
let currentStudentId = null;

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    loadStudents();
});

async function loadStudents() {
    const listContainer = document.getElementById('students-list');
    listContainer.innerHTML = '<div class="loading">Loading students...</div>';

    try {
        const students = await api.getStudents();
        
        if (students.length === 0) {
            listContainer.innerHTML = '<div class="loading">No students available</div>';
            return;
        }

        listContainer.innerHTML = students.map(student => `
            <div class="card" onclick="viewStudent('${student.id}')">
                <div class="card-title">${student.name}</div>
                <div class="card-text">${student.email}</div>
                <div class="card-meta">
                    📚 ${student.courses?.length || 0} enrolled courses
                </div>
            </div>
        `).join('');
    } catch (error) {
        listContainer.innerHTML = '<div class="loading" style="color: var(--danger-color);">Error loading students</div>';
        console.error('Error loading students:', error);
    }
}

async function viewStudent(id) {
    currentStudentId = id;
    const detailContainer = document.getElementById('student-detail');
    const listContainer = document.getElementById('students-list');
    const formContainer = document.getElementById('create-student-form');

    detailContainer.style.display = 'block';
    listContainer.style.display = 'none';
    formContainer.style.display = 'none';

    try {
        const student = await api.getStudent(id);
        document.querySelector('[data-cy="student-name"]').textContent = student.name;
        document.querySelector('[data-cy="student-email"]').textContent = student.email;
        
        const coursesEl = document.querySelector('[data-cy="enrolled-courses"] ul');
        if (student.courses && student.courses.length > 0) {
            coursesEl.innerHTML = student.courses.map(course => `
                <li style="padding: 0.5rem 0; border-bottom: 1px solid var(--border-color);">
                    <strong>${course.title}</strong> - ${course.description || 'No description'}
                </li>
            `).join('');
        } else {
            coursesEl.innerHTML = '<li style="color: var(--text-light);">No enrolled courses</li>';
        }
    } catch (error) {
        showMessage('Error loading student details', 'error');
        console.error('Error loading student:', error);
    }
}

function hideStudentDetail() {
    const detailContainer = document.getElementById('student-detail');
    const listContainer = document.getElementById('students-list');
    
    detailContainer.style.display = 'none';
    listContainer.style.display = 'grid';
}

function showCreateStudentForm() {
    const formContainer = document.getElementById('create-student-form');
    const listContainer = document.getElementById('students-list');
    const detailContainer = document.getElementById('student-detail');
    
    formContainer.style.display = 'block';
    listContainer.style.display = 'none';
    detailContainer.style.display = 'none';
    
    // Reset form
    document.getElementById('student-form').reset();
}

function hideCreateStudentForm() {
    const formContainer = document.getElementById('create-student-form');
    const listContainer = document.getElementById('students-list');
    
    formContainer.style.display = 'none';
    listContainer.style.display = 'grid';
}

async function handleCreateStudent(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const student = {
        name: formData.get('name'),
        email: formData.get('email')
    };

    try {
        await api.createStudent(student);
        showMessage('Student created successfully!');
        hideCreateStudentForm();
        loadStudents();
    } catch (error) {
        showMessage('Error creating student: ' + error.message, 'error');
    }
}

