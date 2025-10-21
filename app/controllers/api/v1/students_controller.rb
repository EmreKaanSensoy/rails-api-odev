class Api::V1::StudentsController < ApplicationController
  before_action :set_student, only: [:show]

  # GET /api/v1/students
  def index
    @students = Student.all
    render json: @students
  end

  # GET /api/v1/students/1
  def show
    # Hatalı olan "include: :courses" yerine,
    # kursları manuel olarak çekip JSON'a ekliyoruz.
    render json: @student.as_json.merge(
      courses: @student.enrollments.map(&:course)
    )
  end

  # POST /api/v1/students
  def create
    @student = Student.new(student_params)

    if @student.save
      render json: @student, status: :created
    else
      render json: @student.errors.messages, status: :unprocessable_entity
    end
  end

  private

  def set_student
    @student = Student.find(params[:id])
  end

  def student_params
    params.require(:student).permit(:name, :email)
  end
end