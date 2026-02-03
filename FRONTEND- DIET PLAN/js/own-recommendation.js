// own-recommendation.js - Food Database with Recommended Grams
document.addEventListener('DOMContentLoaded', function() {
    console.log('Food Recommendations with Cart System Loaded');
    
    // Check if user is logged in
    if (!localStorage.getItem('userLoggedIn')) {
        window.location.href = 'login.html';
        return;
    }
    
    // Load user data
    const userName = localStorage.getItem('userName') || 'User';
    const userNameDisplay = document.getElementById('userNameDisplay');
    if(userNameDisplay) userNameDisplay.textContent = userName;
    
    // Food Database with Recommended Grams
    const foodDatabase = {
        all: [], // This will be populated with all items
    
    // ========== VEGETARIAN FOODS (50+ items) ==========
    veg: [
        { id: 1, name: "Paneer Butter Masala", category: "veg", calories: 350, protein: 18, carbs: 22, fats: 20, description: "Cottage cheese in rich tomato gravy", recommendedGrams: "100-120g", servingSize: "1 medium bowl" },
        { id: 2, name: "Palak Paneer", category: "veg", calories: 280, protein: 16, carbs: 18, fats: 15, description: "Cottage cheese in spinach gravy", recommendedGrams: "100-120g", servingSize: "1 medium bowl" },
        { id: 3, name: "Chana Masala", category: "veg", calories: 260, protein: 12, carbs: 35, fats: 8, description: "Chickpeas in spicy gravy", recommendedGrams: "100-120g", servingSize: "1 medium bowl" },
        { id: 4, name: "Aloo Gobi", category: "veg", calories: 180, protein: 6, carbs: 28, fats: 5, description: "Potato and cauliflower curry", recommendedGrams: "100-120g", servingSize: "1 medium bowl" },
        { id: 5, name: "Baingan Bharta", category: "veg", calories: 200, protein: 5, carbs: 25, fats: 9, description: "Smoked eggplant mash", recommendedGrams: "100-120g", servingSize: "1 medium bowl" },
        { id: 6, name: "Malai Kofta", category: "veg", calories: 320, protein: 10, carbs: 28, fats: 18, description: "Vegetable balls in creamy gravy", recommendedGrams: "2 pieces (80-100g)", servingSize: "2 koftas" },
        { id: 7, name: "Navratan Korma", category: "veg", calories: 290, protein: 8, carbs: 32, fats: 15, description: "Mixed vegetables in cashew gravy", recommendedGrams: "100-120g", servingSize: "1 medium bowl" },
        { id: 8, name: "Rajma Masala", category: "veg", calories: 270, protein: 14, carbs: 38, fats: 7, description: "Kidney beans curry", recommendedGrams: "100-120g", servingSize: "1 medium bowl" },
        { id: 9, name: "Matar Paneer", category: "veg", calories: 310, protein: 17, carbs: 25, fats: 16, description: "Peas and cottage cheese curry", recommendedGrams: "100-120g", servingSize: "1 medium bowl" },
        { id: 10, name: "Dum Aloo", category: "veg", calories: 240, protein: 5, carbs: 32, fats: 10, description: "Baby potatoes in spicy gravy", recommendedGrams: "6-8 pieces (120-150g)", servingSize: "6-8 aloo" },
        { id: 11, name: "Bhindi Masala", category: "veg", calories: 150, protein: 6, carbs: 18, fats: 7, description: "Okra stir fry with spices", recommendedGrams: "100-120g", servingSize: "1 medium bowl" },
        { id: 12, name: "Mix Vegetable Curry", category: "veg", calories: 190, protein: 7, carbs: 25, fats: 8, description: "Assorted vegetables in curry", recommendedGrams: "100-120g", servingSize: "1 medium bowl" },
        { id: 13, name: "Dal Tadka", category: "veg", calories: 180, protein: 12, carbs: 25, fats: 5, description: "Tempered lentil soup", recommendedGrams: "100-120g", servingSize: "1 medium bowl" },
        { id: 14, name: "Dal Makhani", category: "veg", calories: 250, protein: 13, carbs: 28, fats: 12, description: "Black lentils with cream", recommendedGrams: "100-120g", servingSize: "1 medium bowl" },
        { id: 15, name: "Sarson Ka Saag", category: "veg", calories: 220, protein: 8, carbs: 20, fats: 12, description: "Mustard greens curry", recommendedGrams: "100-120g", servingSize: "1 medium bowl" },
        { id: 16, name: "Methi Malai Mutter", category: "veg", calories: 230, protein: 9, carbs: 22, fats: 13, description: "Fenugreek leaves with peas", recommendedGrams: "100-120g", servingSize: "1 medium bowl" },
        { id: 17, name: "Kadai Paneer", category: "veg", calories: 340, protein: 19, carbs: 20, fats: 21, description: "Cottage cheese with bell peppers", recommendedGrams: "100-120g", servingSize: "1 medium bowl" },
        { id: 18, name: "Vegetable Korma", category: "veg", calories: 270, protein: 7, carbs: 30, fats: 14, description: "Vegetables in creamy sauce", recommendedGrams: "100-120g", servingSize: "1 medium bowl" },
        { id: 19, name: "Aloo Matar", category: "veg", calories: 210, protein: 8, carbs: 35, fats: 6, description: "Potato and peas curry", recommendedGrams: "100-120g", servingSize: "1 medium bowl" },
        { id: 20, name: "Corn Palak", category: "veg", calories: 180, protein: 8, carbs: 25, fats: 6, description: "Corn and spinach curry", recommendedGrams: "100-120g", servingSize: "1 medium bowl" },
        { id: 21, name: "Jeera Aloo", category: "veg", calories: 200, protein: 4, carbs: 38, fats: 5, description: "Cumin potatoes", recommendedGrams: "100-120g", servingSize: "1 medium bowl" },
        { id: 22, name: "Pumpkin Curry", category: "veg", calories: 160, protein: 4, carbs: 22, fats: 7, description: "Sweet pumpkin curry", recommendedGrams: "100-120g", servingSize: "1 medium bowl" },
        { id: 23, name: "Lauki Kofta", category: "veg", calories: 250, protein: 6, carbs: 28, fats: 13, description: "Bottle gourd balls in gravy", recommendedGrams: "2 pieces (80-100g)", servingSize: "2 koftas" },
        { id: 24, name: "Gobi Manchurian", category: "veg", calories: 290, protein: 8, carbs: 32, fats: 15, description: "Cauliflower in Chinese style", recommendedGrams: "6-8 pieces (120-150g)", servingSize: "6-8 pieces" },
        { id: 25, name: "Vegetable Biryani", category: "veg", calories: 380, protein: 10, carbs: 65, fats: 12, description: "Spiced rice with vegetables", recommendedGrams: "200-250g", servingSize: "1 medium plate" },
        { id: 26, name: "Paneer Tikka", category: "veg", calories: 320, protein: 25, carbs: 12, fats: 18, description: "Grilled cottage cheese cubes", recommendedGrams: "6-8 pieces (120-150g)", servingSize: "6-8 pieces" },
        { id: 27, name: "Hara Bhara Kabab", category: "veg", calories: 180, protein: 9, carbs: 22, fats: 7, description: "Green vegetable patties", recommendedGrams: "2 pieces (60-80g)", servingSize: "2 kababs" },
        { id: 28, name: "Vegetable Cutlet", category: "veg", calories: 220, protein: 7, carbs: 28, fats: 10, description: "Mixed vegetable patty", recommendedGrams: "2 pieces (80-100g)", servingSize: "2 cutlets" },
        { id: 29, name: "Aloo Tikki", category: "veg", calories: 190, protein: 4, carbs: 30, fats: 7, description: "Potato patties", recommendedGrams: "2 pieces (60-80g)", servingSize: "2 tikkis" },
        { id: 30, name: "Samosa", category: "veg", calories: 260, protein: 6, carbs: 32, fats: 13, description: "Fried pastry with potato filling", recommendedGrams: "2 pieces (100-120g)", servingSize: "2 samosas" },
        { id: 31, name: "Pav Bhaji", category: "veg", calories: 340, protein: 12, carbs: 55, fats: 10, description: "Spiced vegetable mash with bread", recommendedGrams: "1 plate bhaji + 2 pav", servingSize: "1 plate" },
        { id: 32, name: "Bhel Puri", category: "veg", calories: 180, protein: 5, carbs: 32, fats: 4, description: "Puffed rice snack", recommendedGrams: "100-120g", servingSize: "1 medium plate" },
        { id: 33, name: "Pani Puri", category: "veg", calories: 150, protein: 3, carbs: 28, fats: 3, description: "Crisp puris with flavored water", recommendedGrams: "6 pieces (60-80g)", servingSize: "6 puris" },
        { id: 34, name: "Ragda Patties", category: "veg", calories: 280, protein: 11, carbs: 42, fats: 8, description: "Potato patties with white peas", recommendedGrams: "2 patties + ragda", servingSize: "1 plate" },
        { id: 35, name: "Vegetable Pulao", category: "veg", calories: 320, protein: 8, carbs: 60, fats: 7, description: "Vegetable rice", recommendedGrams: "150-180g", servingSize: "1 medium bowl" },
        { id: 36, name: "Jeera Rice", category: "veg", calories: 280, protein: 5, carbs: 58, fats: 4, description: "Cumin flavored rice", recommendedGrams: "150-180g", servingSize: "1 medium bowl" },
        { id: 37, name: "Veg Fried Rice", category: "veg", calories: 290, protein: 7, carbs: 52, fats: 8, description: "Chinese style fried rice", recommendedGrams: "150-180g", servingSize: "1 medium bowl" },
        { id: 38, name: "Vegetable Hakka Noodles", category: "veg", calories: 310, protein: 9, carbs: 55, fats: 9, description: "Chinese style noodles", recommendedGrams: "150-180g", servingSize: "1 medium bowl" },
        { id: 39, name: "Masala Dosa", category: "veg", calories: 290, protein: 8, carbs: 52, fats: 7, description: "Rice crepe with potato filling", recommendedGrams: "1 dosa (80-100g)", servingSize: "1 dosa" },
        { id: 40, name: "Idli", category: "veg", calories: 140, protein: 5, carbs: 28, fats: 1, description: "Steamed rice cakes", recommendedGrams: "2 pieces (100-120g)", servingSize: "2 idlis" },
        { id: 41, name: "Vada", category: "veg", calories: 180, protein: 6, carbs: 25, fats: 6, description: "Savory lentil donut", recommendedGrams: "2 pieces (100-120g)", servingSize: "2 vadas" },
        { id: 42, name: "Uttapam", category: "veg", calories: 210, protein: 7, carbs: 38, fats: 4, description: "Thick rice pancake", recommendedGrams: "1 piece (80-100g)", servingSize: "1 uttapam" },
        { id: 43, name: "Poha", category: "veg", calories: 220, protein: 6, carbs: 42, fats: 5, description: "Flattened rice breakfast", recommendedGrams: "150-200g", servingSize: "1 medium bowl" },
        { id: 44, name: "Upma", category: "veg", calories: 230, protein: 7, carbs: 38, fats: 7, description: "Semolina breakfast", recommendedGrams: "150-180g", servingSize: "1 medium bowl" },
        { id: 45, name: "Vegetable Sandwich", category: "veg", calories: 250, protein: 9, carbs: 38, fats: 8, description: "Grilled vegetable sandwich", recommendedGrams: "2 slices (80-100g)", servingSize: "1 sandwich" },
        { id: 46, name: "Aloo Paratha", category: "veg", calories: 280, protein: 8, carbs: 45, fats: 9, description: "Potato stuffed flatbread", recommendedGrams: "1 piece (80-100g)", servingSize: "1 paratha" },
        { id: 47, name: "Gobi Paratha", category: "veg", calories: 260, protein: 9, carbs: 42, fats: 8, description: "Cauliflower stuffed flatbread", recommendedGrams: "1 piece (80-100g)", servingSize: "1 paratha" },
        { id: 48, name: "Paneer Paratha", category: "veg", calories: 320, protein: 15, carbs: 38, fats: 15, description: "Cottage cheese stuffed flatbread", recommendedGrams: "1 piece (80-100g)", servingSize: "1 paratha" },
        { id: 49, name: "Methi Paratha", category: "veg", calories: 240, protein: 8, carbs: 40, fats: 7, description: "Fenugreek flatbread", recommendedGrams: "1 piece (80-100g)", servingSize: "1 paratha" },
        { id: 50, name: "Moong Dal Halwa", category: "veg", calories: 420, protein: 10, carbs: 55, fats: 18, description: "Lentil based dessert", recommendedGrams: "50-60g", servingSize: "1 small bowl" }
    ],
    
    // ========== NON-VEGETARIAN FOODS (50+ items) ==========
    nonveg: [
        { id: 101, name: "Butter Chicken", category: "nonveg", calories: 420, protein: 32, carbs: 18, fats: 25, description: "Chicken in tomato butter gravy", recommendedGrams: "100-150g (2 pieces)", servingSize: "2 pieces chicken" },
        { id: 102, name: "Chicken Tikka Masala", category: "nonveg", calories: 380, protein: 35, carbs: 15, fats: 22, description: "Grilled chicken in creamy gravy", recommendedGrams: "100-150g (2 pieces)", servingSize: "2 pieces chicken" },
        { id: 103, name: "Chicken Biryani", category: "nonveg", calories: 450, protein: 28, carbs: 60, fats: 18, description: "Spiced rice with chicken", recommendedGrams: "200-250g", servingSize: "1 medium plate" },
        { id: 104, name: "Mutton Rogan Josh", category: "nonveg", calories: 480, protein: 38, carbs: 12, fats: 32, description: "Lamb in red gravy", recommendedGrams: "100-120g (2 pieces)", servingSize: "2 pieces mutton" },
        { id: 105, name: "Fish Curry", category: "nonveg", calories: 320, protein: 35, carbs: 8, fats: 18, description: "Fish in spicy gravy", recommendedGrams: "150-200g (1 fish)", servingSize: "1 medium fish" },
        { id: 106, name: "Prawn Masala", category: "nonveg", calories: 290, protein: 42, carbs: 10, fats: 12, description: "Prawns in spicy curry", recommendedGrams: "100-120g", servingSize: "8-10 prawns" },
        { id: 107, name: "Chicken Korma", category: "nonveg", calories: 410, protein: 34, carbs: 20, fats: 24, description: "Chicken in creamy sauce", recommendedGrams: "100-150g (2 pieces)", servingSize: "2 pieces chicken" },
        { id: 108, name: "Mutton Korma", category: "nonveg", calories: 520, protein: 42, carbs: 22, fats: 35, description: "Lamb in creamy sauce", recommendedGrams: "100-120g (2 pieces)", servingSize: "2 pieces mutton" },
        { id: 109, name: "Chicken Chettinad", category: "nonveg", calories: 390, protein: 36, carbs: 15, fats: 23, description: "Spicy chicken curry", recommendedGrams: "100-150g (2 pieces)", servingSize: "2 pieces chicken" },
        { id: 110, name: "Chicken Vindaloo", category: "nonveg", calories: 430, protein: 38, carbs: 18, fats: 26, description: "Goan style spicy chicken", recommendedGrams: "100-150g (2 pieces)", servingSize: "2 pieces chicken" },
        { id: 111, name: "Mutton Biryani", category: "nonveg", calories: 520, protein: 35, carbs: 65, fats: 22, description: "Spiced rice with lamb", recommendedGrams: "200-250g", servingSize: "1 medium plate" },
        { id: 112, name: "Fish Fry", category: "nonveg", calories: 280, protein: 32, carbs: 15, fats: 12, description: "Marinated fried fish", recommendedGrams: "150-200g (1 fish)", servingSize: "1 medium fish" },
        { id: 113, name: "Chicken 65", category: "nonveg", calories: 320, protein: 28, carbs: 20, fats: 16, description: "Deep fried chicken chunks", recommendedGrams: "6-8 pieces (120-150g)", servingSize: "6-8 pieces" },
        { id: 114, name: "Chicken Lollipop", category: "nonveg", calories: 290, protein: 25, carbs: 18, fats: 15, description: "Chicken wings appetizer", recommendedGrams: "4-6 pieces (100-120g)", servingSize: "4-6 pieces" },
        { id: 115, name: "Chicken Shawarma", category: "nonveg", calories: 380, protein: 32, carbs: 35, fats: 18, description: "Middle eastern chicken wrap", recommendedGrams: "1 roll (150-180g)", servingSize: "1 shawarma" },
        { id: 116, name: "Chicken Burger", category: "nonveg", calories: 450, protein: 28, carbs: 42, fats: 22, description: "Chicken patty burger", recommendedGrams: "1 burger (150-180g)", servingSize: "1 burger" },
        { id: 117, name: "Chicken Pizza", category: "nonveg", calories: 380, protein: 24, carbs: 45, fats: 18, description: "Chicken topped pizza", recommendedGrams: "2 slices (150-180g)", servingSize: "2 slices" },
        { id: 118, name: "Chicken Fried Rice", category: "nonveg", calories: 420, protein: 26, carbs: 55, fats: 15, description: "Chinese style chicken rice", recommendedGrams: "150-180g", servingSize: "1 medium bowl" },
        { id: 119, name: "Chicken Noodles", category: "nonveg", calories: 410, protein: 28, carbs: 52, fats: 16, description: "Chicken hakka noodles", recommendedGrams: "150-180g", servingSize: "1 medium bowl" },
        { id: 120, name: "Chicken Momos", category: "nonveg", calories: 280, protein: 22, carbs: 32, fats: 10, description: "Steamed chicken dumplings", recommendedGrams: "6 pieces (120-150g)", servingSize: "6 momos" },
        { id: 121, name: "Chicken Spring Roll", category: "nonveg", calories: 320, protein: 18, carbs: 38, fats: 14, description: "Crispy chicken rolls", recommendedGrams: "2 pieces (80-100g)", servingSize: "2 rolls" },
        { id: 122, name: "Chicken Tandoori", category: "nonveg", calories: 350, protein: 45, carbs: 8, fats: 18, description: "Clay oven roasted chicken", recommendedGrams: "2 pieces (150-180g)", servingSize: "2 pieces" },
        { id: 123, name: "Chicken Seekh Kabab", category: "nonveg", calories: 280, protein: 32, carbs: 10, fats: 14, description: "Minced chicken skewers", recommendedGrams: "2 pieces (80-100g)", servingSize: "2 kababs" },
        { id: 124, name: "Chicken Reshmi Kabab", category: "nonveg", calories: 310, protein: 35, carbs: 8, fats: 18, description: "Creamy chicken kababs", recommendedGrams: "2 pieces (80-100g)", servingSize: "2 kababs" },
        { id: 125, name: "Egg Curry", category: "nonveg", calories: 250, protein: 18, carbs: 15, fats: 15, description: "Boiled eggs in curry", recommendedGrams: "2 eggs (100-120g)", servingSize: "2 eggs" },
        { id: 126, name: "Egg Biryani", category: "nonveg", calories: 380, protein: 20, carbs: 58, fats: 12, description: "Spiced rice with eggs", recommendedGrams: "200-250g", servingSize: "1 medium plate" },
        { id: 127, name: "Anda Bhurji", category: "nonveg", calories: 220, protein: 16, carbs: 8, fats: 15, description: "Indian style scrambled eggs", recommendedGrams: "2 eggs (100-120g)", servingSize: "2 eggs" },
        { id: 128, name: "Egg Paratha", category: "nonveg", calories: 320, protein: 18, carbs: 35, fats: 14, description: "Egg stuffed flatbread", recommendedGrams: "1 piece (80-100g)", servingSize: "1 paratha" },
        { id: 129, name: "Keema Matar", category: "nonveg", calories: 420, protein: 38, carbs: 22, fats: 25, description: "Minced meat with peas", recommendedGrams: "100-120g", servingSize: "1 medium bowl" },
        { id: 130, name: "Keema Pav", category: "nonveg", calories: 380, protein: 32, carbs: 35, fats: 18, description: "Minced meat with bread", recommendedGrams: "1 bowl keema + 2 pav", servingSize: "1 plate" },
        { id: 131, name: "Chicken Keema", category: "nonveg", calories: 350, protein: 40, carbs: 15, fats: 18, description: "Minced chicken curry", recommendedGrams: "100-120g", servingSize: "1 medium bowl" },
        { id: 132, name: "Chicken Soup", category: "nonveg", calories: 180, protein: 22, carbs: 12, fats: 6, description: "Clear chicken broth", recommendedGrams: "200-250ml", servingSize: "1 bowl" },
        { id: 133, name: "Chicken Salad", category: "nonveg", calories: 220, protein: 30, carbs: 8, fats: 8, description: "Grilled chicken salad", recommendedGrams: "150-180g", servingSize: "1 plate" },
        { id: 134, name: "Chicken Wrap", category: "nonveg", calories: 320, protein: 25, carbs: 28, fats: 14, description: "Chicken tortilla wrap", recommendedGrams: "1 wrap (150-180g)", servingSize: "1 wrap" },
        { id: 135, name: "Chicken Quesadilla", category: "nonveg", calories: 380, protein: 28, carbs: 32, fats: 20, description: "Chicken stuffed tortilla", recommendedGrams: "2 pieces (150-180g)", servingSize: "2 pieces" },
        { id: 136, name: "Chicken Tacos", category: "nonveg", calories: 290, protein: 22, carbs: 25, fats: 14, description: "Mexican chicken tacos", recommendedGrams: "2 tacos (100-120g)", servingSize: "2 tacos" },
        { id: 137, name: "Chicken Fajitas", category: "nonveg", calories: 350, protein: 38, carbs: 22, fats: 16, description: "Sizzling chicken strips", recommendedGrams: "150-180g", servingSize: "1 plate" },
        { id: 138, name: "Chicken Alfredo Pasta", category: "nonveg", calories: 480, protein: 32, carbs: 45, fats: 25, description: "Creamy chicken pasta", recommendedGrams: "150-180g", servingSize: "1 medium bowl" },
        { id: 139, name: "Chicken Carbonara", category: "nonveg", calories: 520, protein: 35, carbs: 42, fats: 30, description: "Italian chicken pasta", recommendedGrams: "150-180g", servingSize: "1 medium bowl" },
        { id: 140, name: "Chicken Lasagna", category: "nonveg", calories: 450, protein: 38, carbs: 35, fats: 25, description: "Layered chicken pasta", recommendedGrams: "150-180g", servingSize: "1 medium bowl" },
        { id: 141, name: "Chicken Sandwich", category: "nonveg", calories: 320, protein: 25, carbs: 32, fats: 12, description: "Grilled chicken sandwich", recommendedGrams: "1 sandwich (150-180g)", servingSize: "1 sandwich" },
        { id: 142, name: "Chicken Club Sandwich", category: "nonveg", calories: 380, protein: 28, carbs: 35, fats: 18, description: "Triple layer chicken sandwich", recommendedGrams: "1 sandwich (150-180g)", servingSize: "1 sandwich" },
        { id: 143, name: "Chicken Caesar Salad", category: "nonveg", calories: 280, protein: 32, carbs: 15, fats: 12, description: "Chicken salad with dressing", recommendedGrams: "150-180g", servingSize: "1 plate" },
        { id: 144, name: "Chicken Wings", category: "nonveg", calories: 320, protein: 28, carbs: 18, fats: 18, description: "Spicy chicken wings", recommendedGrams: "4-6 pieces (150-180g)", servingSize: "4-6 wings" },
        { id: 145, name: "Chicken Popcorn", category: "nonveg", calories: 290, protein: 25, carbs: 22, fats: 14, description: "Bite sized chicken pieces", recommendedGrams: "100-120g", servingSize: "1 medium bowl" },
        { id: 146, name: "Chicken Nuggets", category: "nonveg", calories: 280, protein: 22, carbs: 25, fats: 12, description: "Breaded chicken pieces", recommendedGrams: "6-8 pieces (120-150g)", servingSize: "6-8 nuggets" },
        { id: 147, name: "Chicken Hot Dog", category: "nonveg", calories: 250, protein: 18, carbs: 22, fats: 12, description: "Chicken sausage in bun", recommendedGrams: "1 hot dog (100-120g)", servingSize: "1 hot dog" },
        { id: 148, name: "Chicken Sausage", category: "nonveg", calories: 220, protein: 25, carbs: 8, fats: 12, description: "Spiced chicken sausage", recommendedGrams: "2 pieces (80-100g)", servingSize: "2 sausages" },
        { id: 149, name: "Chicken Omelette", category: "nonveg", calories: 280, protein: 32, carbs: 5, fats: 15, description: "Egg omelette with chicken", recommendedGrams: "2 eggs (100-120g)", servingSize: "2 eggs" },
        { id: 150, name: "Chicken Breakfast Burrito", category: "nonveg", calories: 380, protein: 28, carbs: 38, fats: 18, description: "Morning chicken wrap", recommendedGrams: "1 burrito (150-180g)", servingSize: "1 burrito" }
    ],
    
    // ========== PICKLES (50+ items) ==========
    pickle: [
        { id: 201, name: "Mango Pickle (Aam ka Achar)", category: "pickle", calories: 180, protein: 2, carbs: 35, fats: 5, description: "Raw mango spicy pickle", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 202, name: "Lemon Pickle (Nimbu ka Achar)", category: "pickle", calories: 150, protein: 1, carbs: 32, fats: 3, description: "Tangy lemon pickle", recommendedGrams: "10-15g", servingSize: "1 tablespoon" },
        { id: 203, name: "Mixed Vegetable Pickle", category: "pickle", calories: 160, protein: 2, carbs: 30, fats: 4, description: "Assorted vegetable pickle", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 204, name: "Garlic Pickle (Lahsun ka Achar)", category: "pickle", calories: 170, protein: 3, carbs: 28, fats: 6, description: "Spicy garlic pickle", recommendedGrams: "10-15g", servingSize: "1 tablespoon" },
        { id: 205, name: "Chilli Pickle (Mirchi ka Achar)", category: "pickle", calories: 140, protein: 2, carbs: 25, fats: 4, description: "Hot green chilli pickle", recommendedGrams: "10-15g", servingSize: "1 tablespoon" },
        { id: 206, name: "Carrot Pickle", category: "pickle", calories: 130, protein: 1, carbs: 28, fats: 3, description: "Sweet and sour carrot pickle", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 207, name: "Ginger Pickle (Adrak ka Achar)", category: "pickle", calories: 160, protein: 2, carbs: 32, fats: 4, description: "Tangy ginger pickle", recommendedGrams: "10-15g", servingSize: "1 tablespoon" },
        { id: 208, name: "Onion Pickle", category: "pickle", calories: 120, protein: 1, carbs: 25, fats: 3, description: "Crunchy onion pickle", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 209, name: "Cauliflower Pickle", category: "pickle", calories: 140, protein: 2, carbs: 26, fats: 4, description: "Gobi ka achar", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 210, name: "Radish Pickle (Mooli ka Achar)", category: "pickle", calories: 110, protein: 1, carbs: 22, fats: 2, description: "White radish pickle", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 211, name: "Bitter Gourd Pickle (Karela ka Achar)", category: "pickle", calories: 130, protein: 2, carbs: 24, fats: 4, description: "Bitter gourd pickle", recommendedGrams: "10-15g", servingSize: "1 tablespoon" },
        { id: 212, name: "Pumpkin Pickle", category: "pickle", calories: 150, protein: 1, carbs: 32, fats: 3, description: "Kaddu ka achar", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 213, name: "Tomato Pickle", category: "pickle", calories: 140, protein: 2, carbs: 28, fats: 3, description: "Tangy tomato pickle", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 214, name: "Mushroom Pickle", category: "pickle", calories: 120, protein: 3, carbs: 18, fats: 4, description: "Button mushroom pickle", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 215, name: "Sweet Mango Pickle", category: "pickle", calories: 220, protein: 1, carbs: 48, fats: 5, description: "Sweet mango pickle", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 216, name: "Green Tomato Pickle", category: "pickle", calories: 130, protein: 1, carbs: 26, fats: 3, description: "Unripe tomato pickle", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 217, name: "Apple Pickle", category: "pickle", calories: 180, protein: 1, carbs: 42, fats: 4, description: "Sweet apple pickle", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 218, name: "Cucumber Pickle", category: "pickle", calories: 100, protein: 1, carbs: 20, fats: 2, description: "Crunchy cucumber pickle", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 219, name: "Beetroot Pickle", category: "pickle", calories: 120, protein: 2, carbs: 24, fats: 2, description: "Sweet beetroot pickle", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 220, name: "Green Chilli Garlic Pickle", category: "pickle", calories: 160, protein: 3, carbs: 25, fats: 6, description: "Spicy chilli garlic combo", recommendedGrams: "10-15g", servingSize: "1 tablespoon" },
        { id: 221, name: "Turnip Pickle", category: "pickle", calories: 110, protein: 1, carbs: 22, fats: 2, description: "Shalgam ka achar", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 222, name: "Jackfruit Pickle", category: "pickle", calories: 170, protein: 2, carbs: 35, fats: 4, description: "Kathal ka achar", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 223, name: "Bamboo Shoot Pickle", category: "pickle", calories: 130, protein: 3, carbs: 22, fats: 3, description: "Bans ke achar", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 224, name: "Mixed Fruit Pickle", category: "pickle", calories: 190, protein: 1, carbs: 42, fats: 4, description: "Assorted fruit pickle", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 225, name: "Date Pickle", category: "pickle", calories: 240, protein: 2, carbs: 55, fats: 3, description: "Sweet date pickle", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 226, name: "Fig Pickle", category: "pickle", calories: 200, protein: 2, carbs: 46, fats: 3, description: "Anjeer ka achar", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 227, name: "Tamarind Pickle", category: "pickle", calories: 180, protein: 2, carbs: 40, fats: 3, description: "Imli ka achar", recommendedGrams: "10-15g", servingSize: "1 tablespoon" },
        { id: 228, name: "Kokum Pickle", category: "pickle", calories: 150, protein: 1, carbs: 32, fats: 3, description: "Sour kokum pickle", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 229, name: "Amla Pickle", category: "pickle", calories: 140, protein: 3, carbs: 28, fats: 3, description: "Indian gooseberry pickle", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 230, name: "Lotus Stem Pickle", category: "pickle", calories: 130, protein: 2, carbs: 25, fats: 3, description: "Kamal kakdi ka achar", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 231, name: "Brinjal Pickle", category: "pickle", calories: 140, protein: 2, carbs: 26, fats: 4, description: "Baingan ka achar", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 232, name: "Okra Pickle", category: "pickle", calories: 130, protein: 2, carbs: 24, fats: 4, description: "Bhindi ka achar", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 233, name: "Potato Pickle", category: "pickle", calories: 160, protein: 2, carbs: 32, fats: 4, description: "Aloo ka achar", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 234, name: "Peach Pickle", category: "pickle", calories: 170, protein: 1, carbs: 38, fats: 3, description: "Aadu ka achar", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 235, name: "Plum Pickle", category: "pickle", calories: 160, protein: 1, carbs: 36, fats: 3, description: "Alubukhara ka achar", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 236, name: "Pear Pickle", category: "pickle", calories: 150, protein: 1, carbs: 34, fats: 3, description: "Nashpati ka achar", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 237, name: "Papaya Pickle", category: "pickle", calories: 140, protein: 1, carbs: 32, fats: 2, description: "Papita ka achar", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 238, name: "Pineapple Pickle", category: "pickle", calories: 160, protein: 1, carbs: 38, fats: 3, description: "Ananas ka achar", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 239, name: "Grapes Pickle", category: "pickle", calories: 180, protein: 1, carbs: 42, fats: 2, description: "Angoor ka achar", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 240, name: "Guava Pickle", category: "pickle", calories: 150, protein: 2, carbs: 32, fats: 3, description: "Amrood ka achar", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 241, name: "Sweet Lime Pickle", category: "pickle", calories: 160, protein: 1, carbs: 35, fats: 3, description: "Mousambi ka achar", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 242, name: "Orange Pickle", category: "pickle", calories: 170, protein: 1, carbs: 38, fats: 3, description: "Santra ka achar", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 243, name: "Watermelon Rind Pickle", category: "pickle", calories: 120, protein: 1, carbs: 26, fats: 2, description: "Tarbuj ki chilka ka achar", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 244, name: "Ash Gourd Pickle", category: "pickle", calories: 110, protein: 1, carbs: 24, fats: 2, description: "Petha ka achar", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 245, name: "Cluster Beans Pickle", category: "pickle", calories: 130, protein: 3, carbs: 22, fats: 3, description: "Gawar phali ka achar", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 246, name: "French Beans Pickle", category: "pickle", calories: 120, protein: 2, carbs: 22, fats: 3, description: "Beans ka achar", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 247, name: "Red Chilli Pickle", category: "pickle", calories: 150, protein: 3, carbs: 25, fats: 5, description: "Lal mirch ka achar", recommendedGrams: "10-15g", servingSize: "1 tablespoon" },
        { id: 248, name: "Bell Pepper Pickle", category: "pickle", calories: 120, protein: 1, carbs: 24, fats: 3, description: "Shimla mirch ka achar", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 249, name: "Zucchini Pickle", category: "pickle", calories: 100, protein: 1, carbs: 20, fats: 2, description: "Turai ka achar", recommendedGrams: "15-20g", servingSize: "1 tablespoon" },
        { id: 250, name: "Bottle Gourd Pickle", category: "pickle", calories: 110, protein: 1, carbs: 22, fats: 2, description: "Lauki ka achar", recommendedGrams: "15-20g", servingSize: "1 tablespoon" }
    ],
    
    // ========== SWEETS (50+ items) ==========
    sweet: [
        { id: 301, name: "Gulab Jamun", category: "sweet", calories: 380, protein: 6, carbs: 65, fats: 12, description: "Milk solids in sugar syrup", recommendedGrams: "2 pieces (60-80g)", servingSize: "2 gulab jamun" },
        { id: 302, name: "Rasgulla", category: "sweet", calories: 290, protein: 8, carbs: 55, fats: 5, description: "Cottage cheese balls in syrup", recommendedGrams: "2 pieces (100-120g)", servingSize: "2 rasgullas" },
        { id: 303, name: "Rasmalai", category: "sweet", calories: 320, protein: 10, carbs: 42, fats: 12, description: "Cottage cheese in sweet milk", recommendedGrams: "2 pieces (80-100g)", servingSize: "2 rasmalai" },
        { id: 304, name: "Jalebi", category: "sweet", calories: 450, protein: 5, carbs: 85, fats: 15, description: "Spiral shaped sweet", recommendedGrams: "2 pieces (80-100g)", servingSize: "2 jalebis" },
        { id: 305, name: "Kaju Katli", category: "sweet", calories: 520, protein: 12, carbs: 38, fats: 35, description: "Cashew fudge", recommendedGrams: "2 pieces (40-50g)", servingSize: "2 pieces" },
        { id: 306, name: "Besan Ladoo", category: "sweet", calories: 400, protein: 9, carbs: 45, fats: 22, description: "Gram flour sweet balls", recommendedGrams: "1 piece (40-50g)", servingSize: "1 ladoo" },
        { id: 307, name: "Mysore Pak", category: "sweet", calories: 480, protein: 8, carbs: 50, fats: 28, description: "Chickpea flour sweet", recommendedGrams: "1 piece (40-50g)", servingSize: "1 piece" },
        { id: 308, name: "Peda", category: "sweet", calories: 450, protein: 10, carbs: 42, fats: 28, description: "Milk sweet", recommendedGrams: "2 pieces (40-50g)", servingSize: "2 pedas" },
        { id: 309, name: "Barfi", category: "sweet", calories: 420, protein: 9, carbs: 48, fats: 22, description: "Milk cake", recommendedGrams: "2 pieces (40-50g)", servingSize: "2 pieces" },
        { id: 310, name: "Soan Papdi", category: "sweet", calories: 380, protein: 5, carbs: 60, fats: 15, description: "Flaky sweet", recommendedGrams: "1 piece (40-50g)", servingSize: "1 piece" },
        { id: 311, name: "Halwa", category: "sweet", calories: 350, protein: 4, carbs: 55, fats: 14, description: "Sweet semolina pudding", recommendedGrams: "1 small bowl (80-100g)", servingSize: "1 bowl" },
        { id: 312, name: "Gajar Halwa", category: "sweet", calories: 380, protein: 8, carbs: 60, fats: 15, description: "Carrot pudding", recommendedGrams: "1 small bowl (80-100g)", servingSize: "1 bowl" },
        { id: 313, name: "Moong Dal Halwa", category: "sweet", calories: 420, protein: 10, carbs: 55, fats: 18, description: "Lentil based dessert", recommendedGrams: "1 small bowl (80-100g)", servingSize: "1 bowl" },
        { id: 314, name: "Shahi Tukda", category: "sweet", calories: 350, protein: 7, carbs: 48, fats: 16, description: "Royal bread pudding", recommendedGrams: "1 piece (80-100g)", servingSize: "1 piece" },
        { id: 315, name: "Kheer", category: "sweet", calories: 320, protein: 8, carbs: 52, fats: 10, description: "Rice pudding", recommendedGrams: "1 small bowl (100-120g)", servingSize: "1 bowl" },
        { id: 316, name: "Payasam", category: "sweet", calories: 340, protein: 9, carbs: 58, fats: 12, description: "South Indian rice pudding", recommendedGrams: "1 small bowl (100-120g)", servingSize: "1 bowl" },
        { id: 317, name: "Phirni", category: "sweet", calories: 310, protein: 8, carbs: 45, fats: 12, description: "Ground rice pudding", recommendedGrams: "1 small bowl (80-100g)", servingSize: "1 bowl" },
        { id: 318, name: "Sandesh", category: "sweet", calories: 280, protein: 12, carbs: 32, fats: 15, description: "Bengali sweet", recommendedGrams: "2 pieces (40-50g)", servingSize: "2 pieces" },
        { id: 319, name: "Cham Cham", category: "sweet", calories: 300, protein: 10, carbs: 45, fats: 12, description: "Bengali cottage cheese sweet", recommendedGrams: "2 pieces (80-100g)", servingSize: "2 pieces" },
        { id: 320, name: "Pantua", category: "sweet", calories: 350, protein: 7, carbs: 55, fats: 15, description: "Deep fried sweet balls", recommendedGrams: "2 pieces (60-80g)", servingSize: "2 pieces" },
        { id: 321, name: "Malai Chop", category: "sweet", calories: 320, protein: 6, carbs: 42, fats: 15, description: "Creamy sweet", recommendedGrams: "1 piece (40-50g)", servingSize: "1 piece" },
        { id: 322, name: "Mihidana", category: "sweet", calories: 380, protein: 5, carbs: 75, fats: 10, description: "Fine grain sweet", recommendedGrams: "1 small bowl (50-60g)", servingSize: "1 bowl" },
        { id: 323, name: "Sitabhog", category: "sweet", calories: 360, protein: 6, carbs: 65, fats: 12, description: "Rice flour sweet", recommendedGrams: "1 small bowl (50-60g)", servingSize: "1 bowl" },
        { id: 324, name: "Chhena Poda", category: "sweet", calories: 340, protein: 14, carbs: 38, fats: 18, description: "Baked cottage cheese", recommendedGrams: "1 piece (80-100g)", servingSize: "1 piece" },
        { id: 325, name: "Chhena Gaja", category: "sweet", calories: 320, protein: 12, carbs: 45, fats: 15, description: "Cottage cheese sweet", recommendedGrams: "2 pieces (60-80g)", servingSize: "2 pieces" },
        { id: 326, name: "Chhena Murki", category: "sweet", calories: 300, protein: 11, carbs: 42, fats: 14, description: "Diamond shaped sweet", recommendedGrams: "4-5 pieces (40-50g)", servingSize: "4-5 pieces" },
        { id: 327, name: "Malpua", category: "sweet", calories: 350, protein: 6, carbs: 55, fats: 14, description: "Sweet pancake", recommendedGrams: "2 pieces (80-100g)", servingSize: "2 pieces" },
        { id: 328, name: "Bebinca", category: "sweet", calories: 420, protein: 10, carbs: 52, fats: 22, description: "Goan layered cake", recommendedGrams: "1 piece (60-80g)", servingSize: "1 piece" },
        { id: 329, name: "Modak", category: "sweet", calories: 280, protein: 5, carbs: 48, fats: 10, description: "Steamed sweet dumplings", recommendedGrams: "2 pieces (60-80g)", servingSize: "2 modaks" },
        { id: 330, name: "Puran Poli", category: "sweet", calories: 320, protein: 8, carbs: 55, fats: 12, description: "Sweet stuffed flatbread", recommendedGrams: "1 piece (80-100g)", servingSize: "1 poli" },
        { id: 331, name: "Ghevar", category: "sweet", calories: 450, protein: 7, carbs: 65, fats: 22, description: "Rajasthani disc shaped sweet", recommendedGrams: "1 piece (60-80g)", servingSize: "1 piece" },
        { id: 332, name: "Mawa Kachori", category: "sweet", calories: 380, protein: 8, carbs: 52, fats: 18, description: "Fried pastry with sweet filling", recommendedGrams: "1 piece (60-80g)", servingSize: "1 piece" },
        { id: 333, name: "Imarti", category: "sweet", calories: 420, protein: 6, carbs: 75, fats: 15, description: "Flower shaped sweet", recommendedGrams: "2 pieces (80-100g)", servingSize: "2 pieces" },
        { id: 334, name: "Balushahi", category: "sweet", calories: 350, protein: 5, carbs: 48, fats: 18, description: "Flaky sweet doughnuts", recommendedGrams: "2 pieces (60-80g)", servingSize: "2 pieces" },
        { id: 335, name: "Khaja", category: "sweet", calories: 380, protein: 6, carbs: 52, fats: 20, description: "Layered pastry", recommendedGrams: "2 pieces (40-50g)", servingSize: "2 pieces" },
        { id: 336, name: "Chikki", category: "sweet", calories: 480, protein: 12, carbs: 55, fats: 25, description: "Nut brittle", recommendedGrams: "1 piece (30-40g)", servingSize: "1 piece" },
        { id: 337, name: "Rewdi", category: "sweet", calories: 420, protein: 4, carbs: 75, fats: 15, description: "Sesame seed candy", recommendedGrams: "2 pieces (40-50g)", servingSize: "2 pieces" },
        { id: 338, name: "Gajak", category: "sweet", calories: 500, protein: 15, carbs: 45, fats: 30, description: "Dry fruit candy", recommendedGrams: "1 piece (30-40g)", servingSize: "1 piece" },
        { id: 339, name: "Pateesa", category: "sweet", calories: 450, protein: 8, carbs: 58, fats: 25, description: "Gram flour sweet", recommendedGrams: "2 pieces (40-50g)", servingSize: "2 pieces" },
        { id: 340, name: "Kulfi", category: "sweet", calories: 280, protein: 8, carbs: 35, fats: 15, description: "Indian ice cream", recommendedGrams: "1 piece (60-80g)", servingSize: "1 kulfi" },
        { id: 341, name: "Falooda", category: "sweet", calories: 350, protein: 9, carbs: 65, fats: 10, description: "Vermicelli dessert drink", recommendedGrams: "1 glass (200-250ml)", servingSize: "1 glass" },
        { id: 342, name: "Rasbhari", category: "sweet", calories: 320, protein: 6, carbs: 55, fats: 12, description: "Sweet berries in syrup", recommendedGrams: "1 small bowl (80-100g)", servingSize: "1 bowl" },
        { id: 343, name: "Mohan Bhog", category: "sweet", calories: 380, protein: 7, carbs: 58, fats: 18, description: "Rich sweet", recommendedGrams: "1 piece (60-80g)", servingSize: "1 piece" },
        { id: 344, name: "Sohan Halwa", category: "sweet", calories: 450, protein: 9, carbs: 55, fats: 25, description: "Multi-layered sweet", recommendedGrams: "1 piece (40-50g)", servingSize: "1 piece" },
        { id: 345, name: "Sohan Papdi", category: "sweet", calories: 420, protein: 6, carbs: 65, fats: 20, description: "Flaky sweet from Punjab", recommendedGrams: "2 pieces (40-50g)", servingSize: "2 pieces" },
        { id: 346, name: "Doodh Peda", category: "sweet", calories: 380, protein: 11, carbs: 42, fats: 22, description: "Milk fudge", recommendedGrams: "2 pieces (40-50g)", servingSize: "2 pieces" },
        { id: 347, name: "Kalakand", category: "sweet", calories: 350, protein: 12, carbs: 38, fats: 20, description: "Milk cake", recommendedGrams: "2 pieces (40-50g)", servingSize: "2 pieces" },
        { id: 348, name: "Milk Cake", category: "sweet", calories: 360, protein: 10, carbs: 45, fats: 18, description: "Solidified milk sweet", recommendedGrams: "1 piece (60-80g)", servingSize: "1 piece" },
        { id: 349, name: "Coconut Barfi", category: "sweet", calories: 400, protein: 4, carbs: 48, fats: 25, description: "Coconut fudge", recommendedGrams: "2 pieces (40-50g)", servingSize: "2 pieces" },
        { id: 350, name: "Carrot Burfi", category: "sweet", calories: 380, protein: 6, carbs: 55, fats: 18, description: "Carrot fudge", recommendedGrams: "2 pieces (40-50g)", servingSize: "2 pieces" }
    ],
    
    // ========== BREADS (50+ items) ==========
    bread: [
        { id: 401, name: "Naan", category: "bread", calories: 320, protein: 9, carbs: 55, fats: 8, description: "Leavened flatbread", recommendedGrams: "1 piece (80-100g)", servingSize: "1 naan" },
        { id: 402, name: "Roti/Chapati", category: "bread", calories: 120, protein: 4, carbs: 25, fats: 2, description: "Whole wheat flatbread", recommendedGrams: "1 piece (40-50g)", servingSize: "1 roti" },
        { id: 403, name: "Paratha", category: "bread", calories: 280, protein: 7, carbs: 40, fats: 12, description: "Layered flatbread", recommendedGrams: "1 piece (80-100g)", servingSize: "1 paratha" },
        { id: 404, name: "Puri", category: "bread", calories: 180, protein: 4, carbs: 25, fats: 8, description: "Deep fried bread", recommendedGrams: "2 pieces (60-80g)", servingSize: "2 puris" },
        { id: 405, name: "Bhatura", category: "bread", calories: 350, protein: 8, carbs: 55, fats: 15, description: "Leavened fried bread", recommendedGrams: "1 piece (80-100g)", servingSize: "1 bhatura" },
        { id: 406, name: "Kulcha", category: "bread", calories: 300, protein: 8, carbs: 52, fats: 8, description: "Leavened bread", recommendedGrams: "1 piece (80-100g)", servingSize: "1 kulcha" },
        { id: 407, name: "Tandoori Roti", category: "bread", calories: 150, protein: 5, carbs: 30, fats: 3, description: "Clay oven baked bread", recommendedGrams: "1 piece (60-80g)", servingSize: "1 roti" },
        { id: 408, name: "Missi Roti", category: "bread", calories: 180, protein: 7, carbs: 28, fats: 5, description: "Gram flour bread", recommendedGrams: "1 piece (60-80g)", servingSize: "1 roti" },
        { id: 409, name: "Makki di Roti", category: "bread", calories: 200, protein: 5, carbs: 35, fats: 6, description: "Corn flour bread", recommendedGrams: "1 piece (80-100g)", servingSize: "1 roti" },
        { id: 410, name: "Bajra Roti", category: "bread", calories: 190, protein: 6, carbs: 32, fats: 5, description: "Pearl millet bread", recommendedGrams: "1 piece (80-100g)", servingSize: "1 roti" },
        { id: 411, name: "Jowar Roti", category: "bread", calories: 170, protein: 5, carbs: 30, fats: 4, description: "Sorghum bread", recommendedGrams: "1 piece (80-100g)", servingSize: "1 roti" },
        { id: 412, name: "Ragi Roti", category: "bread", calories: 160, protein: 6, carbs: 28, fats: 3, description: "Finger millet bread", recommendedGrams: "1 piece (80-100g)", servingSize: "1 roti" },
        { id: 413, name: "Aloo Paratha", category: "bread", calories: 280, protein: 8, carbs: 45, fats: 9, description: "Potato stuffed flatbread", recommendedGrams: "1 piece (80-100g)", servingSize: "1 paratha" },
        { id: 414, name: "Gobi Paratha", category: "bread", calories: 260, protein: 9, carbs: 42, fats: 8, description: "Cauliflower stuffed flatbread", recommendedGrams: "1 piece (80-100g)", servingSize: "1 paratha" },
        { id: 415, name: "Paneer Paratha", category: "bread", calories: 320, protein: 15, carbs: 38, fats: 15, description: "Cottage cheese stuffed flatbread", recommendedGrams: "1 piece (80-100g)", servingSize: "1 paratha" },
        { id: 416, name: "Methi Paratha", category: "bread", calories: 240, protein: 8, carbs: 40, fats: 7, description: "Fenugreek flatbread", recommendedGrams: "1 piece (80-100g)", servingSize: "1 paratha" },
        { id: 417, name: "Mooli Paratha", category: "bread", calories: 250, protein: 7, carbs: 42, fats: 8, description: "Radish stuffed bread", recommendedGrams: "1 piece (80-100g)", servingSize: "1 paratha" },
        { id: 418, name: "Onion Paratha", category: "bread", calories: 230, protein: 6, carbs: 38, fats: 7, description: "Onion stuffed bread", recommendedGrams: "1 piece (80-100g)", servingSize: "1 paratha" },
        { id: 419, name: "Keema Paratha", category: "bread", calories: 350, protein: 18, carbs: 35, fats: 18, description: "Minced meat stuffed bread", recommendedGrams: "1 piece (80-100g)", servingSize: "1 paratha", type: "nonveg" },
        { id: 420, name: "Egg Paratha", category: "bread", calories: 320, protein: 18, carbs: 35, fats: 14, description: "Egg stuffed flatbread", recommendedGrams: "1 piece (80-100g)", servingSize: "1 paratha", type: "nonveg" },
        { id: 421, name: "Cheese Paratha", category: "bread", calories: 380, protein: 16, carbs: 38, fats: 22, description: "Cheese stuffed bread", recommendedGrams: "1 piece (80-100g)", servingSize: "1 paratha" },
        { id: 422, name: "Masala Paratha", category: "bread", calories: 270, protein: 8, carbs: 42, fats: 9, description: "Spiced mixed vegetable bread", recommendedGrams: "1 piece (80-100g)", servingSize: "1 paratha" },
        { id: 423, name: "Pudina Paratha", category: "bread", calories: 220, protein: 6, carbs: 35, fats: 6, description: "Mint flavored bread", recommendedGrams: "1 piece (80-100g)", servingSize: "1 paratha" },
        { id: 424, name: "Ajwain Paratha", category: "bread", calories: 210, protein: 5, carbs: 32, fats: 6, description: "Carom seeds bread", recommendedGrams: "1 piece (80-100g)", servingSize: "1 paratha" },
        { id: 425, name: "Garlic Naan", category: "bread", calories: 350, protein: 10, carbs: 58, fats: 10, description: "Garlic flavored naan", recommendedGrams: "1 piece (80-100g)", servingSize: "1 naan" },
        { id: 426, name: "Butter Naan", category: "bread", calories: 380, protein: 9, carbs: 60, fats: 15, description: "Buttery naan", recommendedGrams: "1 piece (80-100g)", servingSize: "1 naan" },
        { id: 427, name: "Peshawari Naan", category: "bread", calories: 420, protein: 11, carbs: 65, fats: 18, description: "Sweet stuffed naan", recommendedGrams: "1 piece (80-100g)", servingSize: "1 naan" },
        { id: 428, name: "Kashmiri Naan", category: "bread", calories: 400, protein: 10, carbs: 62, fats: 16, description: "Dry fruit stuffed naan", recommendedGrams: "1 piece (80-100g)", servingSize: "1 naan" },
        { id: 429, name: "Amritsari Kulcha", category: "bread", calories: 320, protein: 9, carbs: 52, fats: 10, description: "Stuffed kulcha from Amritsar", recommendedGrams: "1 piece (80-100g)", servingSize: "1 kulcha" },
                { id: 429, name: "Amritsari Kulcha", category: "bread", calories: 320, protein: 9, carbs: 52, fats: 10, description: "Stuffed kulcha from Amritsar", recommendedGrams: "1 piece (80-100g)", servingSize: "1 kulcha" },
        { id: 430, name: "Aloo Kulcha", category: "bread", calories: 340, protein: 8, carbs: 58, fats: 12, description: "Potato stuffed kulcha", recommendedGrams: "1 piece (80-100g)", servingSize: "1 kulcha" },
        { id: 431, name: "Paneer Kulcha", category: "bread", calories: 380, protein: 16, carbs: 52, fats: 18, description: "Cottage cheese stuffed kulcha", recommendedGrams: "1 piece (80-100g)", servingSize: "1 kulcha" },
        { id: 432, name: "Onion Kulcha", category: "bread", calories: 300, protein: 7, carbs: 48, fats: 9, description: "Onion stuffed kulcha", recommendedGrams: "1 piece (80-100g)", servingSize: "1 kulcha" },
        { id: 433, name: "Masala Kulcha", category: "bread", calories: 310, protein: 8, carbs: 50, fats: 10, description: "Spiced vegetable kulcha", recommendedGrams: "1 piece (80-100g)", servingSize: "1 kulcha" },
        { id: 434, name: "Plain Dosa", category: "bread", calories: 180, protein: 5, carbs: 35, fats: 3, description: "Rice crepe", recommendedGrams: "1 dosa (80-100g)", servingSize: "1 dosa" },
        { id: 435, name: "Masala Dosa", category: "bread", calories: 290, protein: 8, carbs: 52, fats: 7, description: "Rice crepe with potato filling", recommendedGrams: "1 dosa (80-100g)", servingSize: "1 dosa" },
        { id: 436, name: "Rava Dosa", category: "bread", calories: 250, protein: 6, carbs: 42, fats: 8, description: "Semolina crepe", recommendedGrams: "1 dosa (80-100g)", servingSize: "1 dosa" },
        { id: 437, name: "Onion Dosa", category: "bread", calories: 280, protein: 7, carbs: 45, fats: 9, description: "Onion topped dosa", recommendedGrams: "1 dosa (80-100g)", servingSize: "1 dosa" },
        { id: 438, name: "Paper Dosa", category: "bread", calories: 220, protein: 5, carbs: 40, fats: 5, description: "Thin crisp dosa", recommendedGrams: "1 dosa (80-100g)", servingSize: "1 dosa" },
        { id: 439, name: "Mysore Masala Dosa", category: "bread", calories: 320, protein: 9, carbs: 55, fats: 10, description: "Spicy masala dosa", recommendedGrams: "1 dosa (80-100g)", servingSize: "1 dosa" },
        { id: 440, name: "Uttapam", category: "bread", calories: 210, protein: 7, carbs: 38, fats: 4, description: "Thick rice pancake", recommendedGrams: "1 piece (80-100g)", servingSize: "1 uttapam" },
        { id: 441, name: "Onion Uttapam", category: "bread", calories: 230, protein: 7, carbs: 40, fats: 5, description: "Onion topped pancake", recommendedGrams: "1 piece (80-100g)", servingSize: "1 uttapam" },
        { id: 442, name: "Tomato Uttapam", category: "bread", calories: 220, protein: 6, carbs: 38, fats: 5, description: "Tomato topped pancake", recommendedGrams: "1 piece (80-100g)", servingSize: "1 uttapam" },
        { id: 443, name: "Mixed Veg Uttapam", category: "bread", calories: 240, protein: 8, carbs: 42, fats: 6, description: "Vegetable pancake", recommendedGrams: "1 piece (80-100g)", servingSize: "1 uttapam" },
        { id: 444, name: "Idli", category: "bread", calories: 140, protein: 5, carbs: 28, fats: 1, description: "Steamed rice cakes", recommendedGrams: "2 pieces (100-120g)", servingSize: "2 idlis" },
        { id: 445, name: "Rava Idli", category: "bread", calories: 160, protein: 5, carbs: 30, fats: 3, description: "Semolina idli", recommendedGrams: "2 pieces (100-120g)", servingSize: "2 idlis" },
        { id: 446, name: "Thatte Idli", category: "bread", calories: 150, protein: 5, carbs: 29, fats: 2, description: "Flat idli", recommendedGrams: "1 piece (80-100g)", servingSize: "1 idli" },
        { id: 447, name: "Kanchipuram Idli", category: "bread", calories: 170, protein: 6, carbs: 32, fats: 3, description: "Spiced idli", recommendedGrams: "2 pieces (100-120g)", servingSize: "2 idlis" },
        { id: 448, name: "Podi Idli", category: "bread", calories: 180, protein: 6, carbs: 32, fats: 4, description: "Idli with spice powder", recommendedGrams: "2 pieces (100-120g)", servingSize: "2 idlis" },
        { id: 449, name: "Appam", category: "bread", calories: 190, protein: 4, carbs: 38, fats: 3, description: "Rice hoppers", recommendedGrams: "2 pieces (100-120g)", servingSize: "2 appams" },
        { id: 450, name: "Neer Dosa", category: "bread", calories: 160, protein: 3, carbs: 32, fats: 2, description: "Thin rice crepe", recommendedGrams: "2 pieces (100-120g)", servingSize: "2 dosas" }
    ],
    
    // ========== SNACKS (50+ items) ==========
    snack: [
        { id: 501, name: "Samosa", category: "snack", calories: 260, protein: 6, carbs: 32, fats: 13, description: "Fried pastry with potato filling", recommendedGrams: "2 pieces (100-120g)", servingSize: "2 samosas" },
        { id: 502, name: "Kachori", category: "snack", calories: 280, protein: 7, carbs: 35, fats: 14, description: "Fried pastry with lentil filling", recommendedGrams: "2 pieces (100-120g)", servingSize: "2 kachoris" },
        { id: 503, name: "Pakora", category: "snack", calories: 220, protein: 5, carbs: 25, fats: 12, description: "Vegetable fritters", recommendedGrams: "6-8 pieces (100-120g)", servingSize: "6-8 pakoras" },
        { id: 504, name: "Bhajiya", category: "snack", calories: 210, protein: 4, carbs: 22, fats: 11, description: "Onion fritters", recommendedGrams: "6-8 pieces (100-120g)", servingSize: "6-8 bhajiyas" },
        { id: 505, name: "Vada Pav", category: "snack", calories: 320, protein: 9, carbs: 45, fats: 15, description: "Potato patty in bun", recommendedGrams: "1 vada pav (150-180g)", servingSize: "1 vada pav" },
        { id: 506, name: "Bhel Puri", category: "snack", calories: 180, protein: 5, carbs: 32, fats: 4, description: "Puffed rice snack", recommendedGrams: "1 plate (150-180g)", servingSize: "1 plate" },
        { id: 507, name: "Pani Puri", category: "snack", calories: 150, protein: 3, carbs: 28, fats: 3, description: "Crisp puris with flavored water", recommendedGrams: "6 pieces (60-80g)", servingSize: "6 puris" },
        { id: 508, name: "Sev Puri", category: "snack", calories: 200, protein: 6, carbs: 35, fats: 6, description: "Crisp puris with toppings", recommendedGrams: "6 pieces (80-100g)", servingSize: "6 puris" },
        { id: 509, name: "Dahi Puri", category: "snack", calories: 220, protein: 7, carbs: 38, fats: 7, description: "Puris with yogurt", recommendedGrams: "6 pieces (80-100g)", servingSize: "6 puris" },
        { id: 510, name: "Ragda Patties", category: "snack", calories: 280, protein: 11, carbs: 42, fats: 8, description: "Potato patties with white peas", recommendedGrams: "2 patties + ragda", servingSize: "1 plate" },
        { id: 511, name: "Aloo Tikki", category: "snack", calories: 190, protein: 4, carbs: 30, fats: 7, description: "Potato patties", recommendedGrams: "2 pieces (60-80g)", servingSize: "2 tikkis" },
        { id: 512, name: "Chole Bhature", category: "snack", calories: 450, protein: 15, carbs: 65, fats: 18, description: "Chickpeas with fried bread", recommendedGrams: "1 bhatura + chole", servingSize: "1 plate" },
        { id: 513, name: "Pav Bhaji", category: "snack", calories: 340, protein: 12, carbs: 55, fats: 10, description: "Spiced vegetable mash with bread", recommendedGrams: "1 plate bhaji + 2 pav", servingSize: "1 plate" },
        { id: 514, name: "Misal Pav", category: "snack", calories: 380, protein: 18, carbs: 52, fats: 12, description: "Spicy sprout curry with bread", recommendedGrams: "1 bowl misal + 2 pav", servingSize: "1 plate" },
        { id: 515, name: "Dhokla", category: "snack", calories: 160, protein: 8, carbs: 25, fats: 4, description: "Steamed chickpea cake", recommendedGrams: "4 pieces (100-120g)", servingSize: "4 pieces" },
        { id: 516, name: "Khandvi", category: "snack", calories: 140, protein: 7, carbs: 18, fats: 5, description: "Gram flour rolls", recommendedGrams: "6-8 pieces (80-100g)", servingSize: "6-8 pieces" },
        { id: 517, name: "Patra", category: "snack", calories: 180, protein: 6, carbs: 28, fats: 6, description: "Colocasia leaves snack", recommendedGrams: "4-6 pieces (80-100g)", servingSize: "4-6 pieces" },
        { id: 518, name: "Chaat", category: "snack", calories: 250, protein: 8, carbs: 38, fats: 8, description: "Mixed savory snack", recommendedGrams: "1 plate (150-180g)", servingSize: "1 plate" },
        { id: 519, name: "Dabeli", category: "snack", calories: 280, protein: 7, carbs: 42, fats: 12, description: "Spiced potato in bun", recommendedGrams: "1 dabeli (150-180g)", servingSize: "1 dabeli" },
        { id: 520, name: "Kathi Roll", category: "snack", calories: 320, protein: 18, carbs: 35, fats: 15, description: "Wrap with filling", recommendedGrams: "1 roll (150-180g)", servingSize: "1 roll" },
        { id: 521, name: "Frankie", category: "snack", calories: 300, protein: 16, carbs: 32, fats: 14, description: "Indian style wrap", recommendedGrams: "1 frankie (150-180g)", servingSize: "1 frankie" },
        { id: 522, name: "Spring Roll", category: "snack", calories: 280, protein: 8, carbs: 35, fats: 12, description: "Vegetable roll", recommendedGrams: "2 pieces (80-100g)", servingSize: "2 rolls" },
        { id: 523, name: "Cutlet", category: "snack", calories: 220, protein: 7, carbs: 28, fats: 10, description: "Vegetable patty", recommendedGrams: "2 pieces (80-100g)", servingSize: "2 cutlets" },
        { id: 524, name: "French Fries", category: "snack", calories: 320, protein: 4, carbs: 38, fats: 18, description: "Deep fried potatoes", recommendedGrams: "1 medium serving (100-120g)", servingSize: "1 serving" },
        { id: 525, name: "Onion Rings", category: "snack", calories: 280, protein: 4, carbs: 32, fats: 16, description: "Battered onion rings", recommendedGrams: "6-8 rings (100-120g)", servingSize: "6-8 rings" },
        { id: 526, name: "Cheese Balls", category: "snack", calories: 350, protein: 12, carbs: 28, fats: 22, description: "Deep fried cheese balls", recommendedGrams: "6-8 pieces (100-120g)", servingSize: "6-8 pieces" },
        { id: 527, name: "Mozzarella Sticks", category: "snack", calories: 320, protein: 15, carbs: 25, fats: 20, description: "Fried cheese sticks", recommendedGrams: "4-6 sticks (100-120g)", servingSize: "4-6 sticks" },
        { id: 528, name: "Nachos", category: "snack", calories: 380, protein: 8, carbs: 45, fats: 20, description: "Tortilla chips with toppings", recommendedGrams: "1 plate (150-180g)", servingSize: "1 plate" },
        { id: 529, name: "Popcorn", category: "snack", calories: 120, protein: 3, carbs: 22, fats: 4, description: "Air popped corn", recommendedGrams: "1 bowl (30-40g popped)", servingSize: "1 bowl" },
        { id: 530, name: "Potato Chips", category: "snack", calories: 280, protein: 3, carbs: 28, fats: 18, description: "Crispy potato slices", recommendedGrams: "1 small packet (30-40g)", servingSize: "1 packet" },
        { id: 531, name: "Namkeen", category: "snack", calories: 320, protein: 8, carbs: 35, fats: 18, description: "Indian savory mix", recommendedGrams: "1 small bowl (30-40g)", servingSize: "1 bowl" },
        { id: 532, name: "Chivda", category: "snack", calories: 280, protein: 6, carbs: 38, fats: 12, description: "Flattened rice snack", recommendedGrams: "1 small bowl (30-40g)", servingSize: "1 bowl" },
        { id: 533, name: "Chakli", category: "snack", calories: 350, protein: 7, carbs: 42, fats: 20, description: "Spiral snack", recommendedGrams: "4-6 pieces (40-50g)", servingSize: "4-6 pieces" },
        { id: 534, name: "Murukku", category: "snack", calories: 340, protein: 6, carbs: 40, fats: 18, description: "South Indian savory", recommendedGrams: "4-6 pieces (40-50g)", servingSize: "4-6 pieces" },
        { id: 535, name: "Thattai", category: "snack", calories: 320, protein: 5, carbs: 38, fats: 16, description: "Rice flour snack", recommendedGrams: "4-6 pieces (40-50g)", servingSize: "4-6 pieces" },
        { id: 536, name: "Kara Boondi", category: "snack", calories: 300, protein: 6, carbs: 35, fats: 15, description: "Fried chickpea droplets", recommendedGrams: "1 small bowl (30-40g)", servingSize: "1 bowl" },
        { id: 537, name: "Masala Peanuts", category: "snack", calories: 380, protein: 15, carbs: 22, fats: 28, description: "Spiced peanuts", recommendedGrams: "1 small bowl (30-40g)", servingSize: "1 bowl" },
        { id: 538, name: "Roasted Chana", category: "snack", calories: 220, protein: 12, carbs: 32, fats: 6, description: "Roasted chickpeas", recommendedGrams: "1 small bowl (40-50g)", servingSize: "1 bowl" },
        { id: 539, name: "Makhana", category: "snack", calories: 180, protein: 6, carbs: 32, fats: 2, description: "Roasted fox nuts", recommendedGrams: "1 small bowl (30-40g)", servingSize: "1 bowl" },
        { id: 540, name: "Trail Mix", category: "snack", calories: 320, protein: 10, carbs: 28, fats: 22, description: "Mixed nuts and dry fruits", recommendedGrams: "1 small handful (25-30g)", servingSize: "1 handful" },
        { id: 541, name: "Energy Bars", category: "snack", calories: 250, protein: 12, carbs: 32, fats: 10, description: "Healthy snack bars", recommendedGrams: "1 bar (40-50g)", servingSize: "1 bar" },
        { id: 542, name: "Granola Bars", category: "snack", calories: 280, protein: 8, carbs: 42, fats: 12, description: "Oat bars", recommendedGrams: "1 bar (40-50g)", servingSize: "1 bar" },
        { id: 543, name: "Protein Bars", category: "snack", calories: 240, protein: 20, carbs: 22, fats: 8, description: "High protein snack", recommendedGrams: "1 bar (40-50g)", servingSize: "1 bar" },
        { id: 544, name: "Rice Cakes", category: "snack", calories: 120, protein: 2, carbs: 25, fats: 1, description: "Puffed rice cakes", recommendedGrams: "2 cakes (20-25g)", servingSize: "2 cakes" },
        { id: 545, name: "Crackers", category: "snack", calories: 180, protein: 3, carbs: 28, fats: 6, description: "Biscuit style snack", recommendedGrams: "4-6 crackers (30-40g)", servingSize: "4-6 crackers" },
        { id: 546, name: "Pretzels", category: "snack", calories: 220, protein: 5, carbs: 42, fats: 3, description: "Baked snack", recommendedGrams: "6-8 pieces (30-40g)", servingSize: "6-8 pieces" },
        { id: 547, name: "Cheese Crackers", category: "snack", calories: 280, protein: 8, carbs: 30, fats: 15, description: "Cheese flavored crackers", recommendedGrams: "6-8 crackers (30-40g)", servingSize: "6-8 crackers" },
        { id: 548, name: "Veggie Sticks", category: "snack", calories: 80, protein: 2, carbs: 15, fats: 2, description: "Raw vegetable sticks", recommendedGrams: "1 cup (100-120g)", servingSize: "1 cup" },
        { id: 549, name: "Hummus with Pita", category: "snack", calories: 280, protein: 10, carbs: 35, fats: 12, description: "Chickpea dip with bread", recommendedGrams: "2 pitas + hummus", servingSize: "2 pitas" },
        { id: 550, name: "Guacamole with Chips", category: "snack", calories: 320, protein: 4, carbs: 38, fats: 20, description: "Avocado dip with chips", recommendedGrams: "1 bowl chips + dip", servingSize: "1 bowl" }
    ],
    
    // ========== DRINKS (50+ items) ==========
    drink: [
        { id: 601, name: "Masala Chai", category: "drink", calories: 80, protein: 2, carbs: 12, fats: 3, description: "Spiced Indian tea", recommendedGrams: "1 cup (150-200ml)", servingSize: "1 cup" },
        { id: 602, name: "Filter Coffee", category: "drink", calories: 60, protein: 1, carbs: 8, fats: 2, description: "South Indian coffee", recommendedGrams: "1 cup (150-200ml)", servingSize: "1 cup" },
        { id: 603, name: "Lassi", category: "drink", calories: 160, protein: 8, carbs: 20, fats: 6, description: "Yogurt based drink", recommendedGrams: "1 glass (200-250ml)", servingSize: "1 glass" },
        { id: 604, name: "Mango Lassi", category: "drink", calories: 220, protein: 8, carbs: 38, fats: 6, description: "Mango yogurt drink", recommendedGrams: "1 glass (200-250ml)", servingSize: "1 glass" },
        { id: 605, name: "Sweet Lassi", category: "drink", calories: 180, protein: 8, carbs: 28, fats: 5, description: "Sweetened yogurt drink", recommendedGrams: "1 glass (200-250ml)", servingSize: "1 glass" },
        { id: 606, name: "Salted Lassi", category: "drink", calories: 140, protein: 9, carbs: 15, fats: 6, description: "Salted yogurt drink", recommendedGrams: "1 glass (200-250ml)", servingSize: "1 glass" },
        { id: 607, name: "Buttermilk (Chaas)", category: "drink", calories: 60, protein: 4, carbs: 8, fats: 2, description: "Spiced buttermilk", recommendedGrams: "1 glass (200-250ml)", servingSize: "1 glass" },
        { id: 608, name: "Jaljeera", category: "drink", calories: 50, protein: 1, carbs: 10, fats: 1, description: "Cumin flavored drink", recommendedGrams: "1 glass (200-250ml)", servingSize: "1 glass" },
        { id: 609, name: "Nimbu Pani", category: "drink", calories: 70, protein: 0, carbs: 18, fats: 0, description: "Lemonade", recommendedGrams: "1 glass (200-250ml)", servingSize: "1 glass" },
        { id: 610, name: "Aam Panna", category: "drink", calories: 90, protein: 1, carbs: 22, fats: 0, description: "Raw mango drink", recommendedGrams: "1 glass (200-250ml)", servingSize: "1 glass" },
        { id: 611, name: "Shikanji", category: "drink", calories: 120, protein: 1, carbs: 30, fats: 0, description: "Indian style lemonade", recommendedGrams: "1 glass (200-250ml)", servingSize: "1 glass" },
        { id: 612, name: "Badam Milk", category: "drink", calories: 200, protein: 8, carbs: 22, fats: 10, description: "Almond milk", recommendedGrams: "1 glass (200-250ml)", servingSize: "1 glass" },
        { id: 613, name: "Kesar Milk", category: "drink", calories: 180, protein: 8, carbs: 20, fats: 8, description: "Saffron milk", recommendedGrams: "1 glass (200-250ml)", servingSize: "1 glass" },
        { id: 614, name: "Turmeric Milk (Haldi Doodh)", category: "drink", calories: 150, protein: 8, carbs: 18, fats: 6, description: "Golden milk", recommendedGrams: "1 glass (200-250ml)", servingSize: "1 glass" },
        { id: 615, name: "Rose Milk", category: "drink", calories: 160, protein: 7, carbs: 22, fats: 6, description: "Rose flavored milk", recommendedGrams: "1 glass (200-250ml)", servingSize: "1 glass" },
        { id: 616, name: "Chocolate Milk", category: "drink", calories: 220, protein: 9, carbs: 32, fats: 8, description: "Chocolate flavored milk", recommendedGrams: "1 glass (200-250ml)", servingSize: "1 glass" },
        { id: 617, name: "Strawberry Milk", category: "drink", calories: 200, protein: 8, carbs: 28, fats: 7, description: "Strawberry flavored milk", recommendedGrams: "1 glass (200-250ml)", servingSize: "1 glass" },
        { id: 618, name: "Banana Shake", category: "drink", calories: 280, protein: 10, carbs: 45, fats: 8, description: "Banana milk shake", recommendedGrams: "1 glass (250-300ml)", servingSize: "1 glass" },
        { id: 619, name: "Mango Shake", category: "drink", calories: 320, protein: 8, carbs: 55, fats: 8, description: "Mango milk shake", recommendedGrams: "1 glass (250-300ml)", servingSize: "1 glass" },
        { id: 620, name: "Chocolate Shake", category: "drink", calories: 350, protein: 12, carbs: 48, fats: 12, description: "Chocolate milk shake", recommendedGrams: "1 glass (250-300ml)", servingSize: "1 glass" },
        { id: 621, name: "Oreo Shake", category: "drink", calories: 380, protein: 10, carbs: 52, fats: 15, description: "Oreo cookie shake", recommendedGrams: "1 glass (250-300ml)", servingSize: "1 glass" },
        { id: 622, name: "KitKat Shake", category: "drink", calories: 360, protein: 9, carbs: 50, fats: 14, description: "KitKat chocolate shake", recommendedGrams: "1 glass (250-300ml)", servingSize: "1 glass" },
        { id: 623, name: "Cold Coffee", category: "drink", calories: 220, protein: 8, carbs: 32, fats: 8, description: "Iced coffee", recommendedGrams: "1 glass (250-300ml)", servingSize: "1 glass" },
        { id: 624, name: "Frappuccino", category: "drink", calories: 280, protein: 6, carbs: 42, fats: 10, description: "Blended coffee drink", recommendedGrams: "1 glass (250-300ml)", servingSize: "1 glass" },
        { id: 625, name: "Mocha", category: "drink", calories: 240, protein: 8, carbs: 35, fats: 9, description: "Coffee chocolate drink", recommendedGrams: "1 cup (200-250ml)", servingSize: "1 cup" },
        { id: 626, name: "Cappuccino", category: "drink", calories: 120, protein: 6, carbs: 15, fats: 5, description: "Frothy coffee", recommendedGrams: "1 cup (200-250ml)", servingSize: "1 cup" },
        { id: 627, name: "Latte", category: "drink", calories: 140, protein: 8, carbs: 18, fats: 6, description: "Milk coffee", recommendedGrams: "1 cup (200-250ml)", servingSize: "1 cup" },
        { id: 628, name: "Espresso", category: "drink", calories: 5, protein: 0, carbs: 1, fats: 0, description: "Strong coffee shot", recommendedGrams: "1 shot (30ml)", servingSize: "1 shot" },
        { id: 629, name: "Americano", category: "drink", calories: 10, protein: 0, carbs: 2, fats: 0, description: "Black coffee", recommendedGrams: "1 cup (200-250ml)", servingSize: "1 cup" },
        { id: 630, name: "Green Tea", category: "drink", calories: 2, protein: 0, carbs: 0, fats: 0, description: "Healthy tea", recommendedGrams: "1 cup (200-250ml)", servingSize: "1 cup" },
        { id: 631, name: "Black Tea", category: "drink", calories: 2, protein: 0, carbs: 0, fats: 0, description: "Plain tea", recommendedGrams: "1 cup (200-250ml)", servingSize: "1 cup" },
        { id: 632, name: "Herbal Tea", category: "drink", calories: 5, protein: 0, carbs: 1, fats: 0, description: "Infusion tea", recommendedGrams: "1 cup (200-250ml)", servingSize: "1 cup" },
        { id: 633, name: "Chamomile Tea", category: "drink", calories: 2, protein: 0, carbs: 0, fats: 0, description: "Calming tea", recommendedGrams: "1 cup (200-250ml)", servingSize: "1 cup" },
        { id: 634, name: "Peppermint Tea", category: "drink", calories: 2, protein: 0, carbs: 0, fats: 0, description: "Mint tea", recommendedGrams: "1 cup (200-250ml)", servingSize: "1 cup" },
        { id: 635, name: "Ginger Tea", category: "drink", calories: 10, protein: 0, carbs: 2, fats: 0, description: "Ginger infused tea", recommendedGrams: "1 cup (200-250ml)", servingSize: "1 cup" },
        { id: 636, name: "Tulsi Tea", category: "drink", calories: 5, protein: 0, carbs: 1, fats: 0, description: "Holy basil tea", recommendedGrams: "1 cup (200-250ml)", servingSize: "1 cup" },
        { id: 637, name: "Smoothie", category: "drink", calories: 180, protein: 6, carbs: 32, fats: 4, description: "Blended fruit drink", recommendedGrams: "1 glass (250-300ml)", servingSize: "1 glass" },
        { id: 638, name: "Berry Smoothie", category: "drink", calories: 160, protein: 5, carbs: 28, fats: 3, description: "Mixed berry smoothie", recommendedGrams: "1 glass (250-300ml)", servingSize: "1 glass" },
        { id: 639, name: "Green Smoothie", category: "drink", calories: 120, protein: 4, carbs: 22, fats: 2, description: "Vegetable smoothie", recommendedGrams: "1 glass (250-300ml)", servingSize: "1 glass" },
        { id: 640, name: "Protein Smoothie", category: "drink", calories: 220, protein: 25, carbs: 18, fats: 6, description: "High protein drink", recommendedGrams: "1 glass (250-300ml)", servingSize: "1 glass" },
        { id: 641, name: "Fresh Juice", category: "drink", calories: 120, protein: 1, carbs: 28, fats: 0, description: "Fresh fruit juice", recommendedGrams: "1 glass (200-250ml)", servingSize: "1 glass" },
        { id: 642, name: "Orange Juice", category: "drink", calories: 110, protein: 2, carbs: 25, fats: 0, description: "Fresh orange juice", recommendedGrams: "1 glass (200-250ml)", servingSize: "1 glass" },
        { id: 643, name: "Apple Juice", category: "drink", calories: 115, protein: 0, carbs: 28, fats: 0, description: "Apple juice", recommendedGrams: "1 glass (200-250ml)", servingSize: "1 glass" },
        { id: 644, name: "Pomegranate Juice", category: "drink", calories: 135, protein: 1, carbs: 32, fats: 0, description: "Pomegranate juice", recommendedGrams: "1 glass (200-250ml)", servingSize: "1 glass" },
        { id: 645, name: "Cranberry Juice", category: "drink", calories: 125, protein: 0, carbs: 30, fats: 0, description: "Cranberry juice", recommendedGrams: "1 glass (200-250ml)", servingSize: "1 glass" },
        { id: 646, name: "Coconut Water", category: "drink", calories: 45, protein: 2, carbs: 9, fats: 0, description: "Natural electrolyte drink", recommendedGrams: "1 glass (200-250ml)", servingSize: "1 glass" },
        { id: 647, name: "Sugarcane Juice", category: "drink", calories: 180, protein: 0, carbs: 45, fats: 0, description: "Fresh sugarcane juice", recommendedGrams: "1 glass (200-250ml)", servingSize: "1 glass" },
        { id: 648, name: "Watermelon Juice", category: "drink", calories: 90, protein: 1, carbs: 22, fats: 0, description: "Watermelon juice", recommendedGrams: "1 glass (200-250ml)", servingSize: "1 glass" },
        { id: 649, name: "Carrot Juice", category: "drink", calories: 95, protein: 1, carbs: 22, fats: 0, description: "Fresh carrot juice", recommendedGrams: "1 glass (200-250ml)", servingSize: "1 glass" },
        { id: 650, name: "Beetroot Juice", category: "drink", calories: 100, protein: 2, carbs: 22, fats: 0, description: "Beetroot juice", recommendedGrams: "1 glass (200-250ml)", servingSize: "1 glass" }
    ]
    };
    
    // Combine all items into 'all' category
    foodDatabase.all = [
        ...foodDatabase.veg,
        ...foodDatabase.nonveg,
        ...foodDatabase.pickle,
        ...foodDatabase.sweet,
        ...foodDatabase.bread,
        ...foodDatabase.snack,
        ...foodDatabase.drink
    ];
    
    // Initialize variables
    let currentCategory = 'all';
    let currentPage = 1;
    const itemsPerPage = 12;
    let currentFoods = [];
    let currentSort = 'name_asc';
    
    // Cart system variables
    let cartItems = JSON.parse(localStorage.getItem('dietCart') || '[]');
    
    // DOM Elements
    const categoryTabs = document.querySelectorAll('.category-tab');
    const foodItemsGrid = document.getElementById('foodItemsGrid');
    const currentCategoryTitle = document.getElementById('currentCategoryTitle');
    const displayCount = document.getElementById('displayCount');
    const sortSelect = document.getElementById('sortBy');
    const pagination = document.getElementById('pagination');
    
    // Cart elements
    const cartToggleBtn = document.getElementById('cartToggleBtn');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartCount = document.getElementById('cartCount');
    const headerCartCount = document.getElementById('headerCartCount');
    const quickCartCount = document.getElementById('quickCartCount');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartEmptyState = document.getElementById('cartEmptyState');
    const cartSummary = document.getElementById('cartSummary');
    const cartTotalItems = document.getElementById('cartTotalItems');
    const cartTotalCalories = document.getElementById('cartTotalCalories');
    const cartTotalProtein = document.getElementById('cartTotalProtein');
    const cartTotalCarbs = document.getElementById('cartTotalCarbs');
    const cartDailyTotal = document.getElementById('cartDailyTotal');
    const createDietBtn = document.getElementById('createDietBtn');
    const clearCartBtn = document.getElementById('clearCartBtn');
    const saveCartBtn = document.getElementById('saveCartBtn');
    const viewCartBtn = document.getElementById('viewCartBtn');
    
    // Modal elements
    const foodDetailsModal = document.getElementById('foodDetailsModal');
    const closeFoodModal = document.getElementById('closeFoodModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const addToCartBtn = document.getElementById('addToCartBtn');
    const createDietModal = document.getElementById('createDietModal');
    const closeDietModal = document.getElementById('closeDietModal');
    const cancelDietBtn = document.getElementById('cancelDietBtn');
    const saveDietPlanBtn = document.getElementById('saveDietPlanBtn');
    
    // Report Modal elements
    const dietReportModal = document.getElementById('dietReportModal');
    const closeReportModal = document.getElementById('closeReportModal');
    const closeReportBtn = document.getElementById('closeReportBtn');
    const exportReportBtn = document.getElementById('exportReportBtn');
    const reportBody = document.getElementById('reportBody');
    
    // Success and Toast elements
    const successModal = document.getElementById('successModal');
    const closeSuccessModal = document.getElementById('closeSuccessModal');
    const successMessage = document.getElementById('successMessage');
    const toastNotification = document.getElementById('toastNotification');
    const toastMessage = document.getElementById('toastMessage');
    
    // ========== INITIALIZE ==========
    initializeCategoryTabs();
    updateCartCount();
    loadCategory('all');
    setupCartEvents();
    setupModalEvents();
    
    // ========== FUNCTIONS ==========
    
    // Initialize category tabs
    function initializeCategoryTabs() {
        categoryTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                categoryTabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                currentCategory = this.getAttribute('data-category');
                currentPage = 1;
                loadCategory(currentCategory);
            });
        });
    }
    
    // Setup cart event listeners
    function setupCartEvents() {
        if (cartToggleBtn) cartToggleBtn.addEventListener('click', toggleCart);
        if (viewCartBtn) viewCartBtn.addEventListener('click', toggleCart);
        if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
        if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
        if (clearCartBtn) clearCartBtn.addEventListener('click', clearCart);
        if (saveCartBtn) saveCartBtn.addEventListener('click', saveCart);
        
        // Create Diet Button now shows report directly
        if (createDietBtn) {
            createDietBtn.addEventListener('click', showDietReport);
        }
        
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') closeCart();
        });
    }
    
    // Setup modal event listeners
    function setupModalEvents() {
        // Food details modal
        if (closeFoodModal) closeFoodModal.addEventListener('click', () => foodDetailsModal.style.display = 'none');
        if (closeModalBtn) closeModalBtn.addEventListener('click', () => foodDetailsModal.style.display = 'none');
        if (foodDetailsModal) foodDetailsModal.addEventListener('click', function(e) {
            if (e.target === this) this.style.display = 'none';
        });
        
        // Create diet modal
        if (closeDietModal) closeDietModal.addEventListener('click', () => createDietModal.style.display = 'none');
        if (cancelDietBtn) cancelDietBtn.addEventListener('click', () => createDietModal.style.display = 'none');
        if (createDietModal) createDietModal.addEventListener('click', function(e) {
            if (e.target === this) this.style.display = 'none';
        });
        
        // Report modal
        if (closeReportModal) closeReportModal.addEventListener('click', () => dietReportModal.style.display = 'none');
        if (closeReportBtn) closeReportBtn.addEventListener('click', () => dietReportModal.style.display = 'none');
        if (dietReportModal) dietReportModal.addEventListener('click', function(e) {
            if (e.target === this) this.style.display = 'none';
        });
        
        // Export report button
        if (exportReportBtn) {
            exportReportBtn.addEventListener('click', exportReportAsPDF);
        }
        
        // Success modal
        if (closeSuccessModal) closeSuccessModal.addEventListener('click', () => successModal.style.display = 'none');
        if (successModal) successModal.addEventListener('click', function(e) {
            if (e.target === this) this.style.display = 'none';
        });
    }
    
    // Load category
    function loadCategory(category) {
        const categoryNames = {
            'all': 'All Food Items',
            'veg': 'Vegetarian Foods',
            'nonveg': 'Non-Vegetarian Foods',
            'pickle': 'Pickles',
            'sweet': 'Sweets & Desserts',
            'bread': 'Breads & Rotis',
            'snack': 'Snacks',
            'drink': 'Drinks & Beverages'
        };
        
        if(currentCategoryTitle) {
            currentCategoryTitle.textContent = categoryNames[category];
        }
        
        currentFoods = [...foodDatabase[category]];
        sortFoods();
        displayFoods();
        updateDisplayCount();
    }
    
    // Sort foods
    function sortFoods() {
        switch(currentSort) {
            case 'name_asc': currentFoods.sort((a, b) => a.name.localeCompare(b.name)); break;
            case 'name_desc': currentFoods.sort((a, b) => b.name.localeCompare(a.name)); break;
            case 'calories_asc': currentFoods.sort((a, b) => a.calories - b.calories); break;
            case 'calories_desc': currentFoods.sort((a, b) => b.calories - a.calories); break;
        }
    }
    
    // Display foods with Recommended Grams
    function displayFoods() {
        if (!currentFoods || currentFoods.length === 0) {
            foodItemsGrid.innerHTML = `
                <div class="no-results" style="grid-column: 1 / -1; text-align: center; padding: 50px;">
                    <i class="fas fa-utensils" style="font-size: 3rem; color: #ccc; margin-bottom: 20px;"></i>
                    <h3>No Food Items Found</h3>
                    <p>Try selecting a different category</p>
                </div>
            `;
            return;
        }
        
        const totalPages = Math.ceil(currentFoods.length / itemsPerPage);
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const foodsToDisplay = currentFoods.slice(startIndex, endIndex);
        
        foodItemsGrid.innerHTML = '';
        
        foodsToDisplay.forEach(food => {
            const foodCard = createFoodCard(food);
            foodItemsGrid.innerHTML += foodCard;
        });
        
        setTimeout(() => {
            document.querySelectorAll('.view-details-btn').forEach(button => {
                button.addEventListener('click', function(e) {
                    e.stopPropagation();
                    const foodId = parseInt(this.getAttribute('data-id'));
                    showFoodDetails(foodId);
                });
            });
            
            document.querySelectorAll('.add-to-cart-btn').forEach(button => {
                button.addEventListener('click', function(e) {
                    e.stopPropagation();
                    const foodId = parseInt(this.getAttribute('data-id'));
                    addToCart(foodId);
                });
            });
            
            document.querySelectorAll('.food-item-card').forEach(card => {
                card.addEventListener('click', function(e) {
                    if (!e.target.closest('.add-to-cart-btn') && !e.target.closest('.view-details-btn')) {
                        const foodId = parseInt(this.getAttribute('data-id'));
                        showFoodDetails(foodId);
                    }
                });
            });
        }, 100);
        
        updatePagination(totalPages);
    }
    
    // Create food card HTML with Recommended Grams
    function createFoodCard(food) {
        const inCart = cartItems.some(item => item.id === food.id);
        
        return `
            <div class="food-item-card" data-id="${food.id}">
                <div class="food-item-header">
                    <h3 class="food-item-name">${food.name}</h3>
                    <span class="food-item-category category-${food.category}">${food.category}</span>
                </div>
                
                <div class="food-item-details">
                    <p class="food-item-description">${food.description}</p>
                    
                    <!-- Recommended Grams Section -->
                    <div class="nutrition-grams-info">
                        <div class="nutrition-item">
                            <span class="nutrition-label">Calories</span>
                            <span class="nutrition-value">${food.calories}</span>
                        </div>
                        <div class="nutrition-item">
                            <span class="nutrition-label">Protein</span>
                            <span class="nutrition-value">${food.protein}g</span>
                        </div>
                        <div class="nutrition-item">
                            <span class="nutrition-label">Carbs</span>
                            <span class="nutrition-value">${food.carbs}g</span>
                        </div>
                        <div class="nutrition-item">
                            <span class="nutrition-label">Fat</span>
                            <span class="nutrition-value">${food.fats}g</span>
                        </div>
                        
                        <div class="grams-info">
                            <span class="grams-label">Recommended Serving</span>
                            <span class="grams-value">${food.recommendedGrams}</span>
                            <span class="serving-size">${food.servingSize}</span>
                        </div>
                    </div>
                </div>
                
                <div class="food-item-footer">
                    <div class="food-item-calories">
                        <i class="fas fa-fire"></i> ${food.calories} calories
                    </div>
                    <div class="food-item-actions">
                        <button class="view-details-btn" data-id="${food.id}">
                            <i class="fas fa-eye"></i> Details
                        </button>
                        <button class="add-to-cart-btn ${inCart ? 'in-cart' : ''}" data-id="${food.id}">
                            <i class="fas ${inCart ? 'fa-check' : 'fa-cart-plus'}"></i> 
                            ${inCart ? 'In Cart' : 'Add to Cart'}
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
    
    // ========== CART FUNCTIONS ==========
    
    function addToCart(foodId) {
        let food = null;
        for (const category in foodDatabase) {
            if (category !== 'all') {
                food = foodDatabase[category].find(f => f.id === foodId);
                if (food) break;
            }
        }
        
        if (!food) return;
        
        const existingItem = cartItems.find(item => item.id === foodId);
        
        if (existingItem) {
            existingItem.quantity += 1;
            showToast(`${food.name} quantity updated`);
        } else {
            cartItems.push({
                ...food,
                quantity: 1,
                addedAt: new Date().toISOString()
            });
            showToast(`${food.name} added to cart`);
        }
        
        saveCartToStorage();
        updateCartDisplay();
        updateCartCount();
        loadCategory(currentCategory);
        openCart();
    }
    
    function removeFromCart(foodId) {
        cartItems = cartItems.filter(item => item.id !== foodId);
        saveCartToStorage();
        updateCartDisplay();
        updateCartCount();
        loadCategory(currentCategory);
        showToast('Item removed from cart');
    }
    
    function updateQuantity(foodId, newQuantity) {
        const item = cartItems.find(item => item.id === foodId);
        if (item) {
            if (newQuantity < 1) {
                removeFromCart(foodId);
            } else {
                item.quantity = newQuantity;
                saveCartToStorage();
                updateCartDisplay();
                updateCartSummary();
            }
        }
    }
    
    function updateCartDisplay() {
        if (cartItems.length === 0) {
            cartEmptyState.style.display = 'block';
            cartItemsList.innerHTML = '';
            cartSummary.style.display = 'none';
            createDietBtn.disabled = true;
        } else {
            cartEmptyState.style.display = 'none';
            cartSummary.style.display = 'block';
            createDietBtn.disabled = false;
            
            let itemsHtml = '';
            cartItems.forEach(item => {
                const itemCalories = item.calories * (item.quantity || 1);
                itemsHtml += `
                    <div class="cart-item">
                        <div class="cart-item-info">
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-grams">${item.recommendedGrams}</div>
                            <div class="cart-item-details">
                                <span><i class="fas fa-fire"></i> ${item.calories} cal each</span>
                                <span>${item.category}</span>
                            </div>
                            <div class="cart-item-controls">
                                <div class="quantity-control">
                                    <button class="quantity-btn decrease" onclick="updateQuantityFromCart(${item.id}, ${item.quantity - 1})">-</button>
                                    <span class="quantity-value">${item.quantity}</span>
                                    <button class="quantity-btn increase" onclick="updateQuantityFromCart(${item.id}, ${item.quantity + 1})">+</button>
                                </div>
                                <span class="item-total">${itemCalories} cal</span>
                            </div>
                        </div>
                        <button class="remove-cart-item" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                `;
            });
            cartItemsList.innerHTML = itemsHtml;
            
            updateCartSummary();
        }
    }
    
    function updateCartSummary() {
        let totalItems = 0;
        let totalCalories = 0;
        let totalProtein = 0;
        let totalCarbs = 0;
        
        cartItems.forEach(item => {
            totalItems += item.quantity;
            totalCalories += item.calories * item.quantity;
            totalProtein += item.protein * item.quantity;
            totalCarbs += item.carbs * item.quantity;
        });
        
        cartTotalItems.textContent = totalItems;
        cartTotalCalories.textContent = totalCalories;
        cartTotalProtein.textContent = `${totalProtein.toFixed(1)}g`;
        cartTotalCarbs.textContent = `${totalCarbs.toFixed(1)}g`;
        cartDailyTotal.textContent = `${totalCalories} cal`;
    }
    
    function updateCartCount() {
        const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
        
        cartCount.textContent = totalItems;
        headerCartCount.textContent = `${totalItems} items`;
        quickCartCount.textContent = totalItems;
        
        updateCartBadge(totalItems);
    }
    
    function updateCartBadge(count) {
        const badge = document.querySelector('.cart-count');
        if (badge) {
            badge.style.transform = 'scale(1.2)';
            setTimeout(() => {
                badge.style.transform = 'scale(1)';
            }, 300);
        }
    }
    
    function saveCartToStorage() {
        localStorage.setItem('dietCart', JSON.stringify(cartItems));
    }
    
    function clearCart() {
        if (cartItems.length === 0) return;
        
        if (confirm('Are you sure you want to clear your diet cart?')) {
            cartItems = [];
            saveCartToStorage();
            updateCartDisplay();
            updateCartCount();
            loadCategory(currentCategory);
            showToast('Cart cleared');
        }
    }
    
    function saveCart() {
        if (cartItems.length === 0) {
            showToast('Cart is empty!');
            return;
        }
        
        const savedCarts = JSON.parse(localStorage.getItem('savedCarts') || '[]');
        const cartData = {
            id: Date.now(),
            name: `Saved Cart ${new Date().toLocaleDateString()}`,
            items: cartItems,
            totalItems: cartItems.reduce((sum, item) => sum + item.quantity, 0),
            totalCalories: cartItems.reduce((sum, item) => sum + (item.calories * item.quantity), 0),
            savedAt: new Date().toISOString()
        };
        
        savedCarts.push(cartData);
        localStorage.setItem('savedCarts', JSON.stringify(savedCarts));
        showToast('Cart saved for later!');
    }
    
    function toggleCart() {
        cartSidebar.classList.toggle('open');
        cartOverlay.style.display = cartSidebar.classList.contains('open') ? 'block' : 'none';
        document.body.style.overflow = cartSidebar.classList.contains('open') ? 'hidden' : '';
    }
    
    function openCart() {
        cartSidebar.classList.add('open');
        cartOverlay.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
    
    function closeCart() {
        cartSidebar.classList.remove('open');
        cartOverlay.style.display = 'none';
        document.body.style.overflow = '';
    }
    
    // ========== DIET PLAN REPORT FUNCTIONS ==========
    
    function showDietReport() {
        if (cartItems.length === 0) {
            showToast('Add items to cart first!');
            return;
        }
        
        // Calculate totals
        const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
        const totalCalories = cartItems.reduce((sum, item) => sum + (item.calories * item.quantity), 0);
        const totalProtein = cartItems.reduce((sum, item) => sum + (item.protein * item.quantity), 0);
        const totalCarbs = cartItems.reduce((sum, item) => sum + (item.carbs * item.quantity), 0);
        const totalFats = cartItems.reduce((sum, item) => sum + (item.fats * item.quantity), 0);
        
        // Generate report HTML
        const reportHTML = `
            <div class="report-content">
                <div class="report-header">
                    <div class="report-title">
                        <h3>Diet Plan Report</h3>
                        <p>Generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}</p>
                    </div>
                    <div class="report-user">
                        <p><strong>User:</strong> ${userName}</p>
                        <p><strong>Total Items:</strong> ${totalItems}</p>
                    </div>
                </div>
                
                <div class="report-summary">
                    <h4><i class="fas fa-chart-pie"></i> Nutrition Summary</h4>
                    <div class="report-summary-grid">
                        <div class="report-summary-item">
                            <span>Total Calories</span>
                            <strong>${totalCalories}</strong>
                        </div>
                        <div class="report-summary-item">
                            <span>Total Protein</span>
                            <strong>${totalProtein.toFixed(1)}g</strong>
                        </div>
                        <div class="report-summary-item">
                            <span>Total Carbs</span>
                            <strong>${totalCarbs.toFixed(1)}g</strong>
                        </div>
                        <div class="report-summary-item">
                            <span>Total Fats</span>
                            <strong>${totalFats.toFixed(1)}g</strong>
                        </div>
                    </div>
                </div>
                
                <div class="items-list-section">
                    <h4><i class="fas fa-list"></i> Selected Items with Recommended Grams</h4>
                    <div class="items-list">
                        ${generateItemsList()}
                    </div>
                </div>
                
                <div class="meal-planning-tips">
                    <h4><i class="fas fa-lightbulb"></i> Meal Planning Tips</h4>
                    <ul>
                        <li>Divide your daily calories into 3 main meals and 2 snacks</li>
                        <li>Include protein in every meal for satiety</li>
                        <li>Drink at least 2 liters of water daily</li>
                        <li>Have your last meal 2-3 hours before bedtime</li>
                    </ul>
                </div>
                
                <div class="report-footer">
                    <p><strong>Note:</strong> This is a personalized diet plan. Consult a nutritionist for professional advice.</p>
                    <p>Calorie values are approximate and may vary based on preparation method.</p>
                </div>
            </div>
        `;
        
        reportBody.innerHTML = reportHTML;
        dietReportModal.style.display = 'flex';
        closeCart();
    }
    
    function generateItemsList() {
        if (cartItems.length === 0) {
            return '<p class="no-items">No items in cart</p>';
        }
        
        let itemsHTML = '';
        
        cartItems.forEach(item => {
            const categoryNames = {
                'veg': 'Vegetarian',
                'nonveg': 'Non-Veg',
                'pickle': 'Pickle',
                'sweet': 'Sweet',
                'bread': 'Bread',
                'snack': 'Snack',
                'drink': 'Drink'
            };
            
            itemsHTML += `
                <div class="item-row">
                    <span class="item-name">${item.name}</span>
                    <span class="item-category category-${item.category}">${categoryNames[item.category] || item.category}</span>
                    <span class="item-quantity">${item.quantity}</span>
                    <span class="item-grams">${item.recommendedGrams}</span>
                    <span class="item-calories">${item.calories * item.quantity} cal</span>
                </div>
            `;
        });
        
        return itemsHTML;
    }
    
    // ========== PDF EXPORT FUNCTION ==========
    
    async function exportReportAsPDF() {
        try {
            showToast('Generating PDF...');
            
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF('p', 'mm', 'a4');
            
            // Add title
            doc.setFontSize(20);
            doc.setTextColor(40, 40, 40);
            doc.text('Diet Plan Report', 105, 20, { align: 'center' });
            
            // Add date and user
            doc.setFontSize(10);
            doc.setTextColor(100, 100, 100);
            doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 105, 30, { align: 'center' });
            doc.text(`User: ${userName}`, 105, 35, { align: 'center' });
            
            // Add summary
            doc.setFontSize(14);
            doc.setTextColor(40, 40, 40);
            doc.text('Nutrition Summary', 20, 50);
            
            const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
            const totalCalories = cartItems.reduce((sum, item) => sum + (item.calories * item.quantity), 0);
            const totalProtein = cartItems.reduce((sum, item) => sum + (item.protein * item.quantity), 0);
            const totalCarbs = cartItems.reduce((sum, item) => sum + (item.carbs * item.quantity), 0);
            
            doc.setFontSize(10);
            doc.text(`Total Items: ${totalItems}`, 20, 60);
            doc.text(`Total Calories: ${totalCalories}`, 20, 65);
            doc.text(`Total Protein: ${totalProtein.toFixed(1)}g`, 100, 60);
            doc.text(`Total Carbs: ${totalCarbs.toFixed(1)}g`, 100, 65);
            
            // Add items list with recommended grams
            doc.setFontSize(14);
            doc.text('Selected Food Items', 20, 80);
            
            doc.setFontSize(10);
            let yPos = 90;
            let itemCount = 1;
            
            cartItems.forEach(item => {
                if (yPos > 270) {
                    doc.addPage();
                    yPos = 20;
                }
                
                doc.text(`${itemCount}. ${item.name}`, 20, yPos);
                doc.text(`   Category: ${item.category}`, 30, yPos + 5);
                doc.text(`   Quantity: ${item.quantity}`, 30, yPos + 10);
                doc.text(`   Recommended: ${item.recommendedGrams}`, 30, yPos + 15);
                doc.text(`   Calories: ${item.calories * item.quantity}`, 30, yPos + 20);
                yPos += 30;
                itemCount++;
            });
            
            // Add footer
            const pageCount = doc.internal.getNumberOfPages();
            for (let i = 1; i <= pageCount; i++) {
                doc.setPage(i);
                doc.setFontSize(8);
                doc.setTextColor(150, 150, 150);
                doc.text(`Page ${i} of ${pageCount}`, 105, 287, { align: 'center' });
                doc.text('Generated by DietPlan Pro', 105, 292, { align: 'center' });
            }
            
            // Save PDF
            doc.save(`Diet_Plan_Report_${new Date().toISOString().slice(0,10)}.pdf`);
            
            showToast('PDF downloaded successfully!');
            
        } catch (error) {
            console.error('PDF generation error:', error);
            showToast('Error generating PDF. Please try again.');
        }
    }
    
    // ========== HELPER FUNCTIONS ==========
    
    function showToast(message) {
        if (toastNotification && toastMessage) {
            toastMessage.textContent = message;
            toastNotification.style.display = 'flex';
            
            setTimeout(() => {
                toastNotification.style.display = 'none';
            }, 3000);
        }
    }
    
    function showSuccessModal(message) {
        if (successModal && successMessage) {
            successMessage.textContent = message;
            successModal.style.display = 'flex';
        }
    }
    
    function updateDisplayCount() {
        if(displayCount) {
            displayCount.textContent = `${currentFoods.length} items`;
        }
    }
    
    function updatePagination(totalPages) {
        if(!pagination) return;
        
        pagination.innerHTML = '';
        
        if (totalPages <= 1) return;
        
        // Previous button
        const prevButton = document.createElement('button');
        prevButton.className = 'pagination-btn';
        prevButton.innerHTML = '<i class="fas fa-chevron-left"></i>';
        prevButton.disabled = currentPage === 1;
        prevButton.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                displayFoods();
            }
        });
        pagination.appendChild(prevButton);
        
        // Page numbers
        const startPage = Math.max(1, currentPage - 2);
        const endPage = Math.min(totalPages, currentPage + 2);
        
        for (let i = startPage; i <= endPage; i++) {
            const pageButton = document.createElement('button');
            pageButton.className = 'pagination-btn';
            pageButton.textContent = i;
            if (i === currentPage) {
                pageButton.classList.add('active');
            }
            
            pageButton.addEventListener('click', () => {
                currentPage = i;
                displayFoods();
            });
            
            pagination.appendChild(pageButton);
        }
        
        // Next button
        const nextButton = document.createElement('button');
        nextButton.className = 'pagination-btn';
        nextButton.innerHTML = '<i class="fas fa-chevron-right"></i>';
        nextButton.disabled = currentPage === totalPages;
        nextButton.addEventListener('click', () => {
            if (currentPage < totalPages) {
                currentPage++;
                displayFoods();
            }
        });
        pagination.appendChild(nextButton);
    }
    
    // Sort change event
    if(sortSelect) {
        sortSelect.addEventListener('change', function() {
            currentSort = this.value;
            sortFoods();
            currentPage = 1;
            displayFoods();
        });
    }
    
    // Food details function (simplified)
    function showFoodDetails(foodId) {
        let food = null;
        for (const category in foodDatabase) {
            if (category !== 'all') {
                food = foodDatabase[category].find(f => f.id === foodId);
                if (food) break;
            }
        }
        
        if (!food) return;
        
        const modalContent = `
            <div class="food-detail-item">
                <span class="food-detail-label">Food Name</span>
                <span class="food-detail-value">${food.name}</span>
            </div>
            <div class="food-detail-item">
                <span class="food-detail-label">Category</span>
                <span class="food-detail-value">${food.category}</span>
            </div>
            <div class="food-detail-item">
                <span class="food-detail-label">Description</span>
                <span class="food-detail-value">${food.description}</span>
            </div>
            <div class="food-detail-item">
                <span class="food-detail-label">Recommended Grams</span>
                <span class="food-detail-value grams">${food.recommendedGrams}</span>
            </div>
            <div class="food-detail-item">
                <span class="food-detail-label">Serving Size</span>
                <span class="food-detail-value">${food.servingSize}</span>
            </div>
            <div class="food-detail-item">
                <span class="food-detail-label">Calories</span>
                <span class="food-detail-value calories">${food.calories} cal</span>
            </div>
            <div class="food-detail-item">
                <span class="food-detail-label">Protein</span>
                <span class="food-detail-value">${food.protein}g</span>
            </div>
            <div class="food-detail-item">
                <span class="food-detail-label">Carbohydrates</span>
                <span class="food-detail-value">${food.carbs}g</span>
            </div>
            <div class="food-detail-item">
                <span class="food-detail-label">Fats</span>
                <span class="food-detail-value">${food.fats}g</span>
            </div>
        `;
        
        document.getElementById('foodModalTitle').textContent = food.name;
        document.getElementById('foodModalContent').innerHTML = modalContent;
        foodDetailsModal.style.display = 'flex';
        
        // Update add to cart button
        const inCart = cartItems.some(item => item.id === foodId);
        addToCartBtn.innerHTML = `<i class="fas ${inCart ? 'fa-check' : 'fa-cart-plus'}"></i> ${inCart ? 'In Cart' : 'Add to Cart'}`;
        addToCartBtn.className = `btn btn-primary ${inCart ? 'in-cart' : ''}`;
        
        // Update click event
        addToCartBtn.onclick = function() {
            addToCart(foodId);
            foodDetailsModal.style.display = 'none';
        };
    }
    
    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('userLoggedIn');
            localStorage.removeItem('userName');
            window.location.href = 'index.html';
        });
    }
    
    // Make cart functions global for onclick
    window.updateQuantityFromCart = function(foodId, newQuantity) {
        updateQuantity(foodId, newQuantity);
    };
    
    window.removeFromCart = function(foodId) {
        removeFromCart(foodId);
    };
    
    // Initialize cart display
    updateCartDisplay();
});