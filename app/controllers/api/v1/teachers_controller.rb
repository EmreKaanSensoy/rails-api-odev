class Api::V1::TeachersController < ApplicationController
  before_action :set_teacher, only: [:show]

  # GET /api/v1/teachers
  def index
    @teachers = Teacher.all
    render json: @teachers
  end

  # GET /api/v1/teachers/1
  def show
    # Öğretmenin kurslarını da JSON yanıta ekleyelim
    render json: @teacher.to_json(include: :courses)
  end

  # POST /api/v1/teachers
  def create
    @teacher = Teacher.new(teacher_params)

    if @teacher.save
      render json: @teacher, status: :created
    else
      render json: @teacher.errors.messages, status: :unprocessable_entity
    end
  end

  private

  def set_teacher
    @teacher = Teacher.find(params[:id])
  end

  def teacher_params
    params.require(:teacher).permit(:name, :email)
  end
end