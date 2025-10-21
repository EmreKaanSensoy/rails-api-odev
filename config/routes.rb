Rails.application.routes.draw do

  # API rotalarımızı /api/v1/ ön eki ile grupluyoruz
  namespace :api do
    namespace :v1 do
      
      # /api/v1/teachers (index, show, create)
      resources :teachers, only: [:index, :show, :create]

      # /api/v1/students (index, show, create)
      resources :students, only: [:index, :show, :create]

      # /api/v1/courses (index, show, create, update, destroy)
      resources :courses do
        
        # Bir kursa ait yorumları listelemek ve oluşturmak için:
        # GET /api/v1/courses/:course_id/reviews
        # POST /api/v1/courses/:course_id/reviews
        resources :reviews, only: [:index, :create]
        
        # Bir kursa öğrenci kaydı yapmak için:
        # POST /api/v1/courses/:course_id/enrollments
        resources :enrollments, only: [:create]
      end

    end
  end
  
end