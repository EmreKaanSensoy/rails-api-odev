class Course
  include Mongoid::Document
  field :title, type: String
  field :description, type: String

  # Bir kurs bir öğretmene aittir
  belongs_to :teacher
  
  # Bir kursun birden fazla kaydı (enrollment) olabilir
  has_many :enrollments
  
  # Bir kursun birden fazla yorumu olabilir
  has_many :reviews

  # BURADAKİ :through SATIRINI SİLDİK

  validates :title, presence: true
end