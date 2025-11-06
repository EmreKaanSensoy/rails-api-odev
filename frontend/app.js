// Courses Page Logic
let currentCourseId = null;

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    loadCourses();
    loadTeachers();
});

async function loadCourses() {
    const listContainer = document.getElementById('courses-list');
    listContainer.innerHTML = '<div class="loading">Loading courses...</div>';

    try {
        const courses = await api.getCourses();
        
        if (courses.length === 0) {
            listContainer.innerHTML = '<div class="loading">No courses available</div>';
            return;
        }

        listContainer.innerHTML = courses.map(course => `
            <div class="card" onclick="viewCourse('${course.id}')">
                <div class="card-title">${course.title}</div>
                <div class="card-text">${course.description || 'No description'}</div>
                <div class="card-meta">
                    👤 ${course.teacher?.name || 'Unknown Teacher'}
                </div>
            </div>
        `).join('');
    } catch (error) {
        listContainer.innerHTML = '<div class="loading" style="color: var(--danger-color);">Error loading courses</div>';
        console.error('Error loading courses:', error);
    }
}

async function viewCourse(id) {
    currentCourseId = id;
    const detailContainer = document.getElementById('course-detail');
    const listContainer = document.getElementById('courses-list');
    const formContainer = document.getElementById('create-course-form');

    detailContainer.style.display = 'block';
    listContainer.style.display = 'none';
    formContainer.style.display = 'none';

    try {
        const course = await api.getCourse(id);
        document.querySelector('[data-cy="course-title"]').textContent = course.title;
        document.querySelector('[data-cy="course-description"]').textContent = course.description || 'No description';
        
        const teacherEl = document.querySelector('[data-cy="course-teacher"]');
        if (course.teacher) {
            teacherEl.innerHTML = `<div class="card-meta">👤 <strong>Teacher:</strong> ${course.teacher.name} (${course.teacher.email})</div>`;
        } else {
            teacherEl.innerHTML = '<div class="card-meta">No teacher assigned</div>';
        }
    } catch (error) {
        showMessage('Error loading course details', 'error');
        console.error('Error loading course:', error);
    }
}

function hideCourseDetail() {
    const detailContainer = document.getElementById('course-detail');
    const listContainer = document.getElementById('courses-list');
    
    detailContainer.style.display = 'none';
    listContainer.style.display = 'grid';
}

function showCreateCourseForm() {
    const formContainer = document.getElementById('create-course-form');
    const listContainer = document.getElementById('courses-list');
    const detailContainer = document.getElementById('course-detail');
    
    formContainer.style.display = 'block';
    listContainer.style.display = 'none';
    detailContainer.style.display = 'none';
    
    // Reset form
    document.getElementById('course-form').reset();
}

function hideCreateCourseForm() {
    const formContainer = document.getElementById('create-course-form');
    const listContainer = document.getElementById('courses-list');
    
    formContainer.style.display = 'none';
    listContainer.style.display = 'grid';
}

async function handleCreateCourse(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const course = {
        title: formData.get('title'),
        description: formData.get('description'),
        teacher_id: formData.get('teacher_id')
    };

    try {
        await api.createCourse(course);
        showMessage('Course created successfully!');
        hideCreateCourseForm();
        loadCourses();
    } catch (error) {
        showMessage('Error creating course: ' + error.message, 'error');
    }
}

async function loadTeachers() {
    try {
        const teachers = await api.getTeachers();
        const select = document.getElementById('course-teacher-id');
        
        // Clear existing options except the first one
        while (select.children.length > 1) {
            select.removeChild(select.lastChild);
        }
        
        teachers.forEach(teacher => {
            const option = document.createElement('option');
            option.value = teacher.id;
            option.textContent = `${teacher.name} (${teacher.email})`;
            select.appendChild(option);
        });
    } catch (error) {
        console.error('Error loading teachers:', error);
    }
}

