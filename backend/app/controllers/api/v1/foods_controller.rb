module Api
  module V1
    # CRUD for foods. The controller only handles HTTP:
    # read params → call the model → choose a status → render.
    # The JSON shape comes from FoodSerializer; error handling from BaseController.
    class FoodsController < BaseController
      # Load @food for the actions that work on one record.
      # If the id doesn't exist, Food.find raises → BaseController returns 404.
      before_action :set_food, only: [ :show, :update, :destroy ]

      # GET /api/v1/foods
      def index
        foods = Food.order(:name)
        render_data FoodSerializer.new(foods).serializable_hash
      end

      # GET /api/v1/foods/:id
      def show
        render_data FoodSerializer.new(@food).serializable_hash
      end

      # POST /api/v1/foods
      def create
        food = Food.new(food_params)

        if food.save
          render_data FoodSerializer.new(food).serializable_hash, status: :created
        else
          render_validation_errors(food)
        end
      end

      # PATCH/PUT /api/v1/foods/:id
      def update
        if @food.update(food_params)
          render_data FoodSerializer.new(@food).serializable_hash
        else
          render_validation_errors(@food)
        end
      end

      # DELETE /api/v1/foods/:id
      def destroy
        @food.destroy!
        head :no_content
      end

      private

      def set_food
        @food = Food.find(params[:id])
      end

      # Strong parameters: only these keys can be mass-assigned.
      # Anything else the client sends (e.g. "id", "created_at") is dropped.
      # Requires a top-level "food" key, otherwise ParameterMissing → 400.
      def food_params
        params.expect(food: [ :name, :description, :price, :category, :available ])
      end
    end
  end
end
