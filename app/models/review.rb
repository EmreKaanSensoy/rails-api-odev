class Review
  include Mongoid::Document
  field :content, type: String
  field :rating, type: Integer

  # Yorum bir kursa aittir
  belongs_to :course
  
  # Yorum bir öğrenciye aittir
  belongs_to :student

  validates :rating, inclusion: { in: 1..5 } # Puan 1-5 arası olsun
  validates :content, presence: true
end