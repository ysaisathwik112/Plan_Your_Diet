
-- Insert authentic South Indian foods with nutritional data
INSERT OR IGNORE INTO foods (name, category, region, cuisine_type, calories_per_100g, protein_per_100g, carbs_per_100g, fat_per_100g, fiber_per_100g, is_vegetarian, is_vegan, is_gluten_free, preparation_time, difficulty_level, ingredients, description, image_url) VALUES

-- Breakfast Items
('Idli with Sambar', 'breakfast', 'tamil_nadu', 'traditional', 150, 6, 28, 1, 4, 1, 1, 1, 45, 'medium', '["rice", "black gram", "fenugreek", "turmeric", "tamarind", "drumsticks", "curry leaves"]', 'Steamed rice cakes served with lentil curry - perfect for weight management', 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500'),

('Dosa with Coconut Chutney', 'breakfast', 'karnataka', 'traditional', 180, 7, 32, 2, 3, 1, 1, 1, 30, 'medium', '["rice", "black gram", "coconut", "green chilies", "ginger", "curry leaves"]', 'Crispy fermented crepe with fresh coconut chutney - ideal for weight loss', 'https://images.unsplash.com/photo-1630851243913-49e663aa06d6?w=500'),

('Appam with Stew', 'breakfast', 'kerala', 'traditional', 220, 8, 35, 5, 2, 1, 0, 1, 60, 'hard', '["rice", "coconut milk", "vegetables", "coconut oil", "curry leaves", "ginger"]', 'Soft rice pancakes with coconut milk stew - nutritious and filling', 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500'),

('Upma', 'breakfast', 'andhra_pradesh', 'traditional', 190, 5, 38, 2, 4, 1, 1, 0, 20, 'easy', '["semolina", "mustard seeds", "curry leaves", "onions", "green chilies", "ginger"]', 'Savory semolina porridge - excellent for sustained energy', 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500'),

('Pongal', 'breakfast', 'tamil_nadu', 'traditional', 240, 9, 40, 4, 3, 1, 0, 1, 40, 'medium', '["rice", "moong dal", "ghee", "black pepper", "cumin", "ginger", "curry leaves"]', 'Comfort rice and lentil dish with ghee - great for weight gain', 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=500'),

-- Lunch Items
('Curd Rice', 'lunch', 'tamil_nadu', 'traditional', 140, 4, 25, 3, 1, 1, 0, 1, 15, 'easy', '["rice", "yogurt", "mustard seeds", "curry leaves", "ginger", "green chilies"]', 'Cooling yogurt rice - perfect for digestion and weight management', 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=500'),

('Bisi Bele Bath', 'lunch', 'karnataka', 'traditional', 280, 12, 45, 6, 5, 1, 0, 1, 50, 'medium', '["rice", "toor dal", "vegetables", "tamarind", "jaggery", "ghee", "spices"]', 'Hearty rice-lentil-vegetable dish - excellent for weight gain', 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500'),

('Fish Curry with Rice', 'lunch', 'kerala', 'traditional', 320, 25, 35, 8, 2, 0, 0, 1, 45, 'medium', '["fish", "coconut milk", "curry leaves", "tamarind", "rice", "turmeric", "red chilies"]', 'Protein-rich fish curry - ideal for muscle building', 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=500'),

('Hyderabadi Biryani', 'lunch', 'telangana', 'traditional', 420, 18, 55, 12, 3, 0, 0, 1, 90, 'hard', '["basmati rice", "mutton", "yogurt", "onions", "saffron", "ghee", "biryani masala"]', 'Royal mutton biryani - perfect for weight gain and celebrations', 'https://images.unsplash.com/photo-1563379091339-03246963d17f?w=500'),

('Lemon Rice', 'lunch', 'andhra_pradesh', 'traditional', 160, 3, 32, 2, 2, 1, 1, 1, 20, 'easy', '["rice", "lemon", "turmeric", "mustard seeds", "curry leaves", "peanuts", "green chilies"]', 'Tangy rice dish with healthy fats - great for weight loss', 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=500'),

-- Dinner Items
('Rasam with Rice', 'dinner', 'tamil_nadu', 'traditional', 120, 3, 22, 1, 3, 1, 1, 1, 30, 'easy', '["tamarind", "tomatoes", "toor dal", "black pepper", "cumin", "coriander", "curry leaves"]', 'Light tangy soup with rice - perfect for weight loss dinners', 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500'),

('Sambar Rice', 'dinner', 'tamil_nadu', 'traditional', 180, 8, 32, 2, 5, 1, 1, 1, 40, 'medium', '["toor dal", "rice", "drumsticks", "okra", "tamarind", "sambar powder", "curry leaves"]', 'Nutritious lentil curry with vegetables - balanced meal for any goal', 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500'),

('Avial with Rice', 'dinner', 'kerala', 'traditional', 200, 6, 35, 4, 6, 1, 1, 1, 35, 'medium', '["mixed vegetables", "coconut", "curry leaves", "yogurt", "coconut oil", "rice"]', 'Mixed vegetable curry - fiber-rich and weight management friendly', 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=500'),

('Gongura Mutton', 'dinner', 'telangana', 'traditional', 380, 28, 8, 26, 4, 0, 0, 1, 60, 'hard', '["mutton", "gongura leaves", "onions", "red chilies", "garlic", "ginger", "oil"]', 'Tangy sorrel leaves mutton curry - high protein for weight gain', 'https://images.unsplash.com/photo-1563379091339-03246963d17f?w=500'),

('Ragi Mudde', 'dinner', 'karnataka', 'traditional', 340, 11, 65, 2, 8, 1, 1, 0, 30, 'medium', '["finger millet flour", "water", "salt"]', 'Nutritious finger millet balls - excellent for sustained energy and health', 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500'),

-- Snacks
('Medu Vada', 'snack', 'tamil_nadu', 'traditional', 250, 8, 25, 12, 3, 1, 1, 1, 30, 'medium', '["black gram", "green chilies", "ginger", "curry leaves", "oil for frying"]', 'Crispy lentil donuts - protein-rich snack', 'https://images.unsplash.com/photo-1630851243913-49e663aa06d6?w=500'),

('Banana Chips', 'snack', 'kerala', 'traditional', 520, 2, 58, 31, 7, 1, 1, 1, 45, 'medium', '["raw bananas", "coconut oil", "turmeric", "salt"]', 'Crispy banana chips - high calorie snack for weight gain', 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500'),

('Murukku', 'snack', 'tamil_nadu', 'traditional', 460, 12, 55, 20, 4, 1, 1, 1, 60, 'hard', '["rice flour", "black gram flour", "sesame seeds", "cumin", "oil"]', 'Spiral-shaped savory snack - traditional teatime treat', 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=500'),

('Pesarattu', 'snack', 'andhra_pradesh', 'traditional', 180, 12, 28, 2, 5, 1, 1, 1, 25, 'easy', '["green gram", "green chilies", "ginger", "curry leaves", "onions"]', 'Green gram crepe - high protein, weight loss friendly', 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500'),

('Coconut Laddu', 'snack', 'kerala', 'traditional', 480, 5, 45, 32, 8, 1, 1, 1, 20, 'easy', '["coconut", "jaggery", "cardamom", "ghee"]', 'Sweet coconut balls - healthy weight gain snack', 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=500');
