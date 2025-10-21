class Api::V1::EnrollmentsController < ApplicationController
  before_action :set_course

  # POST /api/v1/courses/:course_id/enrollments
  def create
    # Bir öğrenciyi kursa kaydetmek için yeni bir Enrollment (Kayıt) oluşturuyoruz
    # Hem kurs ID'si (URL'den) hem de öğrenci ID'si (JSON body'den) lazım
    @enrollment = @course.enrollments.new(enrollment_params)

    if @enrollment.save
      render json: @enrollment, status: :created
    else
      render json: @enrollment.errors.messages, status: :unprocessable_entity
    end
  end

  private

  def set_course
    @course = Course.find(params[:course_id])
  end

  def enrollment_params
    # JSON body'den sadece student_id bekliyoruz
    params.require(:enrollment).permit(:student_id)
  end
end