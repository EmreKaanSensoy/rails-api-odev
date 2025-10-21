class Student
  include Mongoid::Document
  field :name, type: String
  field :email, type: String

  # Bir öğrencinin birden fazla kaydı (enrollment) olabilir
  has_many :enrollments
  
  # Bir öğrencinin birden fazla yorumu olabilir
  has_many :reviews
  
  # BURADAKİ :through SATIRINI SİLDİK

  validates :name, presence: true
  validates :email, presence: true, uniqueness: true
end