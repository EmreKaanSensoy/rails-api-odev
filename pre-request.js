// Pre-Request Script - Expected Response'u Environment'a Kaydet

// Teachers - Get All Teachers (Array Response)
pm.environment.set("savedResponseBody", `[
  {
    "id": "64a1b2c3d4e5f6789abcdef0",
    "name": "Dr. Ahmet Yılmaz",
    "email": "ahmet.yilmaz@example.com",
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T10:30:00.000Z"
  },
  {
    "id": "64a1b2c3d4e5f6789abcdef1",
    "name": "Prof. Dr. Fatma Kaya",
    "email": "fatma.kaya@example.com",
    "created_at": "2024-01-15T11:00:00.000Z",
    "updated_at": "2024-01-15T11:00:00.000Z"
  }
]`);

// Teachers - Create Teacher (Object Response)
pm.environment.set("savedResponseBody", `{
  "id": "64a1b2c3d4e5f6789abcdef0",
  "name": "Dr. Ahmet Yılmaz",
  "email": "ahmet.yilmaz@example.com",
  "created_at": "2024-01-15T10:30:00.000Z",
  "updated_at": "2024-01-15T10:30:00.000Z"
}`);

// Students - Get All Students (Array Response)
pm.environment.set("savedResponseBody", `[
  {
    "id": "64a1b2c3d4e5f6789abcdef3",
    "name": "Ayşe Demir",
    "email": "ayse.demir@example.com",
    "created_at": "2024-01-15T13:00:00.000Z",
    "updated_at": "2024-01-15T13:00:00.000Z"
  }
]`);

// Students - Create Student (Object Response)
pm.environment.set("savedResponseBody", `{
  "id": "64a1b2c3d4e5f6789abcdef3",
  "name": "Ayşe Demir",
  "email": "ayse.demir@example.com",
  "created_at": "2024-01-15T13:00:00.000Z",
  "updated_at": "2024-01-15T13:00:00.000Z"
}`);

// Courses - Get All Courses (Array Response)
pm.environment.set("savedResponseBody", `[
  {
    "id": "64a1b2c3d4e5f6789abcdef2",
    "title": "Ruby on Rails Temelleri",
    "description": "Ruby on Rails ile web geliştirme öğrenin",
    "teacher_id": "64a1b2c3d4e5f6789abcdef0",
    "created_at": "2024-01-15T12:00:00.000Z",
    "updated_at": "2024-01-15T12:00:00.000Z",
    "teacher": {
      "id": "64a1b2c3d4e5f6789abcdef0",
      "name": "Dr. Ahmet Yılmaz",
      "email": "ahmet.yilmaz@example.com"
    }
  }
]`);

// Courses - Create Course (Object Response)
pm.environment.set("savedResponseBody", `{
  "id": "64a1b2c3d4e5f6789abcdef2",
  "title": "Ruby on Rails Temelleri",
  "description": "Ruby on Rails ile web geliştirme öğrenin",
  "teacher_id": "64a1b2c3d4e5f6789abcdef0",
  "created_at": "2024-01-15T12:00:00.000Z",
  "updated_at": "2024-01-15T12:00:00.000Z"
}`);

// Courses - Update Course (Object Response)
pm.environment.set("savedResponseBody", `{
  "id": "64a1b2c3d4e5f6789abcdef2",
  "title": "Güncellenmiş Kurs Başlığı",
  "description": "Güncellenmiş kurs açıklaması",
  "teacher_id": "64a1b2c3d4e5f6789abcdef0",
  "created_at": "2024-01-15T12:00:00.000Z",
  "updated_at": "2024-01-15T14:00:00.000Z"
}`);

// Courses - Delete Course (Object Response)
pm.environment.set("savedResponseBody", `{
  "message": "Kurs başarıyla silindi."
}`);

// Enrollments - Create Enrollment (Object Response)
pm.environment.set("savedResponseBody", `{
  "id": "64a1b2c3d4e5f6789abcdef4",
  "course_id": "64a1b2c3d4e5f6789abcdef2",
  "student_id": "64a1b2c3d4e5f6789abcdef3",
  "created_at": "2024-01-15T15:00:00.000Z",
  "updated_at": "2024-01-15T15:00:00.000Z"
}`);

// Reviews - Get Course Reviews (Array Response)
pm.environment.set("savedResponseBody", `[
  {
    "id": "64a1b2c3d4e5f6789abcdef5",
    "content": "Harika bir kurs, çok şey öğrendim!",
    "rating": 5,
    "course_id": "64a1b2c3d4e5f6789abcdef2",
    "student_id": "64a1b2c3d4e5f6789abcdef3",
    "created_at": "2024-01-15T16:00:00.000Z",
    "updated_at": "2024-01-15T16:00:00.000Z",
    "student": {
      "id": "64a1b2c3d4e5f6789abcdef3",
      "name": "Ayşe Demir",
      "email": "ayse.demir@example.com"
    }
  }
]`);

// Reviews - Create Review (Object Response)
pm.environment.set("savedResponseBody", `{
  "id": "64a1b2c3d4e5f6789abcdef5",
  "content": "Harika bir kurs, çok şey öğrendim!",
  "rating": 5,
  "course_id": "64a1b2c3d4e5f6789abcdef2",
  "student_id": "64a1b2c3d4e5f6789abcdef3",
  "created_at": "2024-01-15T16:00:00.000Z",
  "updated_at": "2024-01-15T16:00:00.000Z"
}`);

console.log("Expected response saved to environment");
