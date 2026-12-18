# Be sure to restart your server when you modify this file.
#
# CORS: browsers block JavaScript on one origin (http://localhost:5173, React)
# from reading responses from another origin (http://localhost:3000, Rails)
# unless the server says it's allowed. This tells the browser "yes, the React app may call us".
#
# Read more: https://github.com/cyu/rack-cors

Rails.application.config.middleware.insert_before 0, Rack::Cors do
  allow do
    # Comma-separated list, e.g. FRONTEND_ORIGINS="http://localhost:5173,https://myapp.com"
    origins ENV.fetch("FRONTEND_ORIGINS", "http://localhost:5173").split(",").map(&:strip)

    resource "/api/*",
      headers: :any,
      methods: [ :get, :post, :put, :patch, :delete, :options, :head ]
  end
end
