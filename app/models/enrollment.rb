class Enrollment
  include Mongoid::Document

  # Bu kayıt bir kursa aittir
  belongs_to :course
  
  # Bu kayıt bir öğrenciye aittir
  belongs_to :student
end