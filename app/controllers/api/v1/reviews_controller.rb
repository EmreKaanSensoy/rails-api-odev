class Api::V1::ReviewsController < ApplicationController
  before_action :set_course

  # GET /api/v1/courses/:course_id/reviews
  def index
    @reviews = @course.reviews
    # Yorumları ve yorumu yapan öğrenciyi de yanıta ekleyelim
    render json: @reviews.to_json(include: :student)
  end

  # POST /api/v1/courses/:course_id/reviews
  def create
    # Yorumu direkt olarak kurs üzerinden oluşturuyoruz
    @review = @course.reviews.new(review_params)

    if @review.save
      render json: @review, status: :created
    else
      render json: @review.errors.messages, status: :unprocessable_entity
    end
  end

  private

  def set_course
    @course = Course.find(params[:course_id])
  end

  def review_params
    # JSON body'den content, rating ve student_id bekliyoruz
    params.require(:review).permit(:content, :rating, :student_id)
  end
end