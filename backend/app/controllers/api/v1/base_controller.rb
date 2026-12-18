module Api
  module V1
    # Parent of every v1 API controller. Holds shared behaviour so each
    # resource controller only contains its own actions.
    #
    # Every error leaves the API in one shape: { "errors": { "field": ["message"] } }
    class BaseController < ApplicationController
      # Food.find(999) raises RecordNotFound → turn it into a 404 JSON response.
      rescue_from ActiveRecord::RecordNotFound, with: :render_not_found

      # params.expect(food: [...]) raises this when the "food" key is missing → 400.
      rescue_from ActionController::ParameterMissing, with: :render_bad_request

      private

      # Success response: { "data": <serialized record or list> }
      def render_data(data, status: :ok)
        render json: { data: data }, status: status
      end

      # Validation failure: { "errors": { "name": ["can't be blank"] } } with 422.
      def render_validation_errors(record)
        render json: { errors: record.errors.to_hash }, status: :unprocessable_content
      end

      def render_not_found(exception)
        render json: { errors: { base: [ "#{exception.model || 'Record'} not found" ] } }, status: :not_found
      end

      def render_bad_request(exception)
        render json: { errors: { base: [ exception.message ] } }, status: :bad_request
      end
    end
  end
end
