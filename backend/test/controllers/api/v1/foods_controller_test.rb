require "test_helper"

# Request tests: send real HTTP requests through routes → controller → model →
# serializer, and check the status code and JSON that come back.
class Api::V1::FoodsControllerTest < ActionDispatch::IntegrationTest
  # The exact keys every food in the API must have — no more, no less.
  FOOD_KEYS = %w[id name description price category available].sort.freeze

  setup do
    @biryani = foods(:biryani)
  end

  # Parsed JSON body (response.parsed_body handles the JSON → Hash conversion).
  def json
    response.parsed_body
  end

  # --- GET /api/v1/foods --------------------------------------------------

  test "index lists all foods sorted by name" do
    get api_v1_foods_url, as: :json

    assert_response :ok
    names = json["data"].map { |food| food["name"] }
    assert_equal Food.count, names.size
    assert_equal names.sort, names
  end

  test "index returns only serializer fields" do
    get api_v1_foods_url, as: :json

    json["data"].each { |food| assert_equal FOOD_KEYS, food.keys.sort }
  end

  # --- GET /api/v1/foods/:id ----------------------------------------------

  test "show returns one food in the data envelope" do
    get api_v1_food_url(@biryani), as: :json

    assert_response :ok
    assert_equal(
      { "id" => @biryani.id, "name" => "Chicken Biryani", "description" => "Spiced rice with chicken",
        "price" => "12.50", "category" => "Main", "available" => true },
      json["data"]
    )
  end

  test "show returns 404 for an unknown id" do
    get api_v1_food_url(id: 0), as: :json

    assert_response :not_found
    assert_equal({ "errors" => { "base" => [ "Food not found" ] } }, json)
  end

  # --- POST /api/v1/foods -------------------------------------------------

  test "create saves a food and returns 201" do
    assert_difference("Food.count", 1) do
      post api_v1_foods_url, params: { food: { name: "Pakora", price: "5.5", category: "Starter" } }, as: :json
    end

    assert_response :created
    assert_equal "Pakora", json["data"]["name"]
    assert_equal "5.50", json["data"]["price"]
    assert_equal true, json["data"]["available"]
  end

  test "create ignores fields that are not permitted" do
    post api_v1_foods_url,
         params: { food: { id: 777_777, name: "Pakora", price: 5, category: "Starter", created_at: "2000-01-01" } },
         as: :json

    assert_response :created
    food = Food.find(json["data"]["id"])
    assert_not_equal 777_777, food.id
    assert food.created_at > 1.minute.ago
  end

  test "create returns 422 with errors keyed by field" do
    assert_no_difference("Food.count") do
      post api_v1_foods_url, params: { food: { name: "", price: -1, category: "Snack" } }, as: :json
    end

    assert_response :unprocessable_content
    assert_equal %w[category name price], json["errors"].keys.sort
    assert_equal [ "can't be blank" ], json["errors"]["name"]
  end

  test "create returns 422 for a duplicate name" do
    post api_v1_foods_url, params: { food: { name: "chicken biryani", price: 1, category: "Main" } }, as: :json

    assert_response :unprocessable_content
    assert_includes json["errors"]["name"], "has already been taken"
  end

  test "create returns 400 when the body has no food fields" do
    assert_no_difference("Food.count") do
      post api_v1_foods_url, params: {}, as: :json
    end

    assert_response :bad_request
    assert json["errors"]["base"].first.include?("food")
  end

  # --- PATCH / PUT /api/v1/foods/:id --------------------------------------

  test "patch updates only the fields sent" do
    patch api_v1_food_url(@biryani), params: { food: { price: "13", available: false } }, as: :json

    assert_response :ok
    @biryani.reload
    assert_equal BigDecimal("13"), @biryani.price
    assert_equal false, @biryani.available
    assert_equal "Chicken Biryani", @biryani.name
    assert_equal "13.00", json["data"]["price"]
  end

  test "put also updates" do
    put api_v1_food_url(@biryani), params: { food: { name: "Mutton Biryani" } }, as: :json

    assert_response :ok
    assert_equal "Mutton Biryani", @biryani.reload.name
  end

  test "update returns 422 and leaves the record unchanged" do
    patch api_v1_food_url(@biryani), params: { food: { category: "" } }, as: :json

    assert_response :unprocessable_content
    assert_equal({ "category" => [ "can't be blank" ] }, json["errors"])
    assert_equal "Main", @biryani.reload.category
  end

  test "update returns 404 for an unknown id" do
    patch api_v1_food_url(id: 0), params: { food: { price: 1 } }, as: :json

    assert_response :not_found
  end

  # --- DELETE /api/v1/foods/:id -------------------------------------------

  test "destroy deletes the food and returns 204 with no body" do
    assert_difference("Food.count", -1) do
      delete api_v1_food_url(@biryani), as: :json
    end

    assert_response :no_content
    assert_empty response.body
  end

  test "destroy returns 404 for an unknown id" do
    assert_no_difference("Food.count") do
      delete api_v1_food_url(id: 0), as: :json
    end

    assert_response :not_found
  end

  # --- CORS ---------------------------------------------------------------

  test "CORS allows the React dev origin" do
    get api_v1_foods_url, headers: { "Origin" => "http://localhost:5173" }

    assert_equal "http://localhost:5173", response.headers["Access-Control-Allow-Origin"]
  end

  test "CORS does not allow other origins" do
    get api_v1_foods_url, headers: { "Origin" => "http://evil.example" }

    assert_nil response.headers["Access-Control-Allow-Origin"]
  end
end
