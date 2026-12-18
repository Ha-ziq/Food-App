require "test_helper"

# Unit tests for the Food model: validations, normalization and DB constraints.
# Fixtures (test/fixtures/foods.yml) give us `foods(:biryani)` and `foods(:lassi)`.
class FoodTest < ActiveSupport::TestCase
  # Builds a valid food; each test overrides only the field it cares about.
  def build_food(**overrides)
    Food.new({ name: "Pakora", price: 5.0, category: "Starter" }.merge(overrides))
  end

  test "fixtures and the default builder are valid" do
    assert foods(:biryani).valid?
    assert build_food.valid?
  end

  # --- name ---------------------------------------------------------------

  test "name is required" do
    food = build_food(name: "")
    assert_not food.valid?
    assert_equal [ "can't be blank" ], food.errors[:name]
  end

  test "name is unique, ignoring case" do
    food = build_food(name: "chicken BIRYANI")
    assert_not food.valid?
    assert_includes food.errors[:name], "has already been taken"
  end

  test "name has surrounding spaces stripped" do
    assert_equal "Pakora", build_food(name: "  Pakora  ").name
  end

  test "name longer than 100 characters is invalid" do
    assert_not build_food(name: "a" * 101).valid?
    assert build_food(name: "a" * 100).valid?
  end

  # --- price --------------------------------------------------------------

  test "price is required, with a single message" do
    food = build_food(price: nil)
    assert_not food.valid?
    assert_equal [ "can't be blank" ], food.errors[:price]
  end

  test "price must be greater than zero" do
    [ 0, -1 ].each do |bad|
      food = build_food(price: bad)
      assert_not food.valid?, "#{bad} should be invalid"
      assert_includes food.errors[:price], "must be greater than 0"
    end
  end

  test "price must be a number" do
    food = build_food(price: "abc")
    assert_not food.valid?
    assert_includes food.errors[:price], "is not a number"
  end

  test "price is stored with 2 decimal places" do
    food = build_food(price: "5.555")
    food.save!
    assert_equal BigDecimal("5.56"), food.reload.price
  end

  # --- category -----------------------------------------------------------

  test "category is required, with a single message" do
    food = build_food(category: "")
    assert_not food.valid?
    assert_equal [ "can't be blank" ], food.errors[:category]
  end

  test "category must be one of the allowed values" do
    food = build_food(category: "Snack")
    assert_not food.valid?
    assert_includes food.errors[:category].first, "must be one of"
  end

  test "every allowed category is valid" do
    Food::CATEGORIES.each do |category|
      assert build_food(category: category).valid?, "#{category} should be valid"
    end
  end

  # --- available ----------------------------------------------------------

  test "available defaults to true" do
    assert_equal true, Food.new.available
  end

  test "available can be false but not nil" do
    assert build_food(available: false).valid?
    food = build_food(available: nil)
    assert_not food.valid?
    assert_includes food.errors[:available], "must be true or false"
  end

  # --- database constraints (the safety net under the validations) -------

  test "database rejects a duplicate name even when validations are skipped" do
    assert_raises(ActiveRecord::RecordNotUnique) do
      Food.insert!({ name: "MANGO LASSI", price: 1, category: "Drink" })
    end
  end

  test "database rejects a missing name even when validations are skipped" do
    assert_raises(ActiveRecord::NotNullViolation) do
      Food.insert!({ name: nil, price: 1, category: "Drink" })
    end
  end
end
