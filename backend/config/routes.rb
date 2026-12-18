Rails.application.routes.draw do
  # /api/v1/foods  →  Api::V1::FoodsController  (app/controllers/api/v1/foods_controller.rb)
  namespace :api do
    namespace :v1 do
      # 5 actions only — no :new / :edit (those render HTML forms; React draws the forms).
      resources :foods, only: [ :index, :show, :create, :update, :destroy ]
    end
  end

  # Health check: returns 200 if the app boots. Useful for uptime monitors.
  get "up" => "rails/health#show", as: :rails_health_check
end
