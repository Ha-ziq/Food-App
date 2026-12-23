# Decides what a Food looks like in JSON. This is a whitelist:
# only the attributes listed here are sent (created_at/updated_at are NOT).
#
#   FoodSerializer.new(food).serializable_hash   # => { id: 1, name: "Samosa", ... }
#   FoodSerializer.new(foods).serializable_hash  # => [ { ... }, { ... } ]
class FoodSerializer
  include Alba::Resource

  attributes :id, :name, :description

  attributes :category, :available

  # Always 2 decimal places, as a string: "12.50" (not 12.5 or "12.5").
  # A string keeps exact precision; the frontend formats it for display.
  attribute :price do |food|
    format("%.2f", food.price)
  end
end
