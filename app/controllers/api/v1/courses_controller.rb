class Api::V1::CoursesController < ApplicationController
  # :show, :update, :destroy metodlarından önce @course'u bul
  before_action :set_course, only: [:show, :update, :destroy]

  # GET /api/v1/courses
  def index
    @courses = Course.all
    
    # İlişkili öğretmeni de JSON'a dahil et ve _id'yi id'ye çevir
    courses_json = @courses.map do |course|
      course_hash = course.as_json(include: :teacher)
      # _id'yi id'ye çevir
      course_hash['id'] = course_hash.delete('_id') if course_hash['_id']
      # Teacher'ın da _id'sini id'ye çevir
      if course_hash['teacher'] && course_hash['teacher']['_id']
        course_hash['teacher']['id'] = course_hash['teacher'].delete('_id')
      end
      course_hash
    end
    
    render json: courses_json
  end

  # GET /api/v1/courses/1
  def show
    # Hatalı olan "include: :students" yerine,
    # öğrencileri manuel olarak çekip JSON'a ekliyoruz.
    render json: @course.as_json(include: [:teacher, :reviews]).merge(
      students: @course.enrollments.map(&:student)
    )
  end

  # POST /api/v1/courses
  def create
    @course = Course.new(course_params)

    if @course.save
      render json: @course, status: :created
    else
      # Hata mesajlarını JSON olarak döndür
      render json: @course.errors.messages, status: :unprocessable_entity
    end
  end

  # PATCH/PUT /api/v1/courses/1
  def update
    if @course.update(course_params)
      render json: @course
    else
      render json: @course.errors.messages, status: :unprocessable_entity
    end
  end

  # DELETE /api/v1/courses/1
  def destroy
    @course.destroy
    # Başarılı silme işleminde sadece bir başlık (head) veya mesaj döndür
    render json: { message: 'Kurs başarıyla silindi.' }, status: :ok
  end

  private # Bu metodlar sadece bu dosya içinden çağrılabilir

  # URL'deki :id'ye göre kursu bulan metod
  def set_course
    @course = Course.find(params[:id])
  end

  # Güvenlik için, dışarıdan hangi parametrelerin geleceğine izin verdiğimiz yer
  def course_params
    # Bir kurs oluştururken :title, :description ve hangi öğretmene ait olduğunu
    # belirten :teacher_id parametrelerine izin veriyoruz.
    params.require(:course).permit(:title, :description, :teacher_id)
  end
end