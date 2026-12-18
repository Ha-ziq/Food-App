class Food < ApplicationRecord
  CATEGORIES = %w[Starter Main Dessert Drink].freeze

  # Strip stray spaces so " Biryani " and "Biryani" are treated as the same name.
  normalizes :name, with: ->(name) { name.strip }

  validates :name, presence: true,
                   length: { maximum: 100 },
                   uniqueness: { case_sensitive: false }
  # allow_nil / allow_blank: when empty, show only "can't be blank" instead of two messages.
  validates :price, presence: true,
                    numericality: { greater_than: 0, less_than: 100_000_000, allow_nil: true }
  validates :category, presence: true,
                       inclusion: { in: CATEGORIES, allow_blank: true,
                                    message: "must be one of: #{CATEGORIES.join(', ')}" }
  # presence: true doesn't work for booleans (false counts as "blank"), so use inclusion.
  validates :available, inclusion: { in: [ true, false ], message: "must be true or false" }
end
