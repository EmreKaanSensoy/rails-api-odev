// Teachers Page Logic
let currentTeacherId = null;

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    loadTeachers();
});

async function loadTeachers() {
    const listContainer = document.getElementById('teachers-list');
    listContainer.innerHTML = '<div class="loading">Loading teachers...</div>';

    try {
        const teachers = await api.getTeachers();
        
        if (teachers.length === 0) {
            listContainer.innerHTML = '<div class="loading">No teachers available</div>';
            return;
        }

        listContainer.innerHTML = teachers.map(teacher => `
            <div class="card" onclick="viewTeacher('${teacher.id}')">
                <div class="card-title">${teacher.name}</div>
                <div class="card-text">${teacher.email}</div>
            </div>
        `).join('');
    } catch (error) {
        listContainer.innerHTML = '<div class="loading" style="color: var(--danger-color);">Error loading teachers</div>';
        console.error('Error loading teachers:', error);
    }
}

async function viewTeacher(id) {
    currentTeacherId = id;
    const detailContainer = document.getElementById('teacher-detail');
    const listContainer = document.getElementById('teachers-list');
    const formContainer = document.getElementById('create-teacher-form');

    detailContainer.style.display = 'block';
    listContainer.style.display = 'none';
    formContainer.style.display = 'none';

    try {
        const teacher = await api.getTeacher(id);
        document.querySelector('[data-cy="teacher-name"]').textContent = teacher.name;
        document.querySelector('[data-cy="teacher-email"]').textContent = teacher.email;
    } catch (error) {
        showMessage('Error loading teacher details', 'error');
        console.error('Error loading teacher:', error);
    }
}

function hideTeacherDetail() {
    const detailContainer = document.getElementById('teacher-detail');
    const listContainer = document.getElementById('teachers-list');
    
    detailContainer.style.display = 'none';
    listContainer.style.display = 'grid';
}

function showCreateTeacherForm() {
    const formContainer = document.getElementById('create-teacher-form');
    const listContainer = document.getElementById('teachers-list');
    const detailContainer = document.getElementById('teacher-detail');
    
    formContainer.style.display = 'block';
    listContainer.style.display = 'none';
    detailContainer.style.display = 'none';
    
    // Reset form
    document.getElementById('teacher-form').reset();
}

function hideCreateTeacherForm() {
    const formContainer = document.getElementById('create-teacher-form');
    const listContainer = document.getElementById('teachers-list');
    
    formContainer.style.display = 'none';
    listContainer.style.display = 'grid';
}

async function handleCreateTeacher(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const teacher = {
        name: formData.get('name'),
        email: formData.get('email')
    };

    try {
        await api.createTeacher(teacher);
        showMessage('Teacher created successfully!');
        hideCreateTeacherForm();
        loadTeachers();
    } catch (error) {
        showMessage('Error creating teacher: ' + error.message, 'error');
    }
}

