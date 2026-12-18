# Sample data for development. Safe to run many times (find_or_create_by! won't duplicate).
#   bin/rails db:seed

foods = [
  { name: "Samosa",          description: "Crispy pastry filled with spiced potatoes and peas", price: 2.50,  category: "Starter", available: true },
  { name: "Chicken Tikka",   description: "Boneless chicken marinated in yogurt and spices",    price: 8.99,  category: "Starter", available: true },
  { name: "Chicken Biryani", description: "Fragrant basmati rice layered with spiced chicken",  price: 12.50, category: "Main",    available: true },
  { name: "Beef Nihari",     description: "Slow-cooked beef stew with warm spices",             price: 14.00, category: "Main",    available: false },
  { name: "Daal Chawal",     description: "Lentil curry served with steamed rice",              price: 7.25,  category: "Main",    available: true },
  { name: "Gulab Jamun",     description: "Milk dumplings soaked in rose syrup",                price: 4.00,  category: "Dessert", available: true },
  { name: "Kheer",           description: nil,                                                  price: 3.75,  category: "Dessert", available: true },
  { name: "Mango Lassi",     description: "Chilled yogurt drink blended with mango",            price: 3.50,  category: "Drink",   available: true }
]

foods.each do |attrs|
  Food.find_or_create_by!(name: attrs[:name]) do |food|
    food.assign_attributes(attrs)
  end
end

puts "Seeded #{Food.count} foods."
