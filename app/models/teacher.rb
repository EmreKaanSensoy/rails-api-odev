class Teacher
  include Mongoid::Document
  field :name, type: String
  field :email, type: String

  # Bir öğretmenin birden fazla kursu olabilir
  has_many :courses
  
  validates :name, presence: true
  validates :email, presence: true, uniqueness: true
end
