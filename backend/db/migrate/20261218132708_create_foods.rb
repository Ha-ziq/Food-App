class CreateFoods < ActiveRecord::Migration[8.1]
  def change
    create_table :foods do |t|
      t.string  :name,        null: false
      t.text    :description
      # decimal, not float: exact money math (12.50 stays 12.50)
      t.decimal :price,       null: false, precision: 10, scale: 2
      t.string  :category,    null: false
      t.boolean :available,   null: false, default: true

      t.timestamps
    end

    # Unique on LOWER(name) so "Biryani" and "biryani" can't both exist.
    # Matches the model's `uniqueness: { case_sensitive: false }`.
    add_index :foods, "LOWER(name)", unique: true, name: "index_foods_on_lower_name"
  end
end
