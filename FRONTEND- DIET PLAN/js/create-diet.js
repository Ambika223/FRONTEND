// Create Diet JavaScript - FIXED VERSION WITH EXACT CALORIE CALCULATION
document.addEventListener('DOMContentLoaded', function() {
    console.log('Create diet page loaded successfully');
    
    // Check if user is logged in
    if (!localStorage.getItem('userLoggedIn')) {
        window.location.href = 'login.html';
        return;
    }
    
    // Load user data
    const userName = localStorage.getItem('userName') || 'User';
    document.getElementById('userNameDisplay').textContent = userName;
    
    // Load daily calories
    const dailyCalories = localStorage.getItem('dailyCalories') || '0';
    const caloriesDisplay = document.getElementById('dailyCaloriesDisplay');
    const caloriesSource = document.getElementById('caloriesSource');
    
    if (dailyCalories !== '0') {
        caloriesDisplay.textContent = dailyCalories;
        caloriesSource.textContent = 'Based on your calorie calculation';
    } else {
        caloriesDisplay.textContent = '2000';
        caloriesSource.textContent = 'Default value - Please calculate calories first';
    }
    
    // ==================== ENHANCED FOOD DATABASE ====================
    const foodDatabase = {
        highProtein: [
            { name: 'Chicken Breast', calories: 165, protein: 31, carbs: 0, fat: 3.6, unit: '100g', category: 'protein', type: 'non-veg' },
            { name: 'Eggs (2 large)', calories: 155, protein: 13, carbs: 1.1, fat: 11, unit: '2 eggs', category: 'protein', type: 'non-veg' },
            { name: 'Greek Yogurt', calories: 100, protein: 10, carbs: 4, fat: 5, unit: '100g', category: 'dairy', type: 'vegetarian' },
            { name: 'Tuna', calories: 132, protein: 30, carbs: 0, fat: 1, unit: '100g', category: 'protein', type: 'non-veg' },
            { name: 'Paneer', calories: 265, protein: 18, carbs: 3.5, fat: 20, unit: '100g', category: 'protein', type: 'vegetarian' },
            { name: 'Lentils (cooked)', calories: 116, protein: 9, carbs: 20, fat: 0.4, unit: '100g', category: 'protein', type: 'vegan' },
            { name: 'Whey Protein', calories: 120, protein: 24, carbs: 3, fat: 1, unit: '1 scoop', category: 'supplement', type: 'vegetarian' },
            { name: 'Tofu', calories: 76, protein: 8, carbs: 1.9, fat: 4.8, unit: '100g', category: 'protein', type: 'vegan' },
            { name: 'Cottage Cheese', calories: 98, protein: 11, carbs: 3.4, fat: 4.3, unit: '100g', category: 'protein', type: 'vegetarian' },
            { name: 'Salmon', calories: 206, protein: 22, carbs: 0, fat: 13, unit: '100g', category: 'protein', type: 'non-veg' }
        ],
        complexCarbs: [
            { name: 'Brown Rice', calories: 112, protein: 2.6, carbs: 23, fat: 0.9, unit: '100g cooked', category: 'carbs', type: 'vegan' },
            { name: 'Oats', calories: 389, protein: 16.9, carbs: 66, fat: 6.9, unit: '100g', category: 'carbs', type: 'vegan' },
            { name: 'Sweet Potato', calories: 86, protein: 1.6, carbs: 20, fat: 0.1, unit: '100g', category: 'carbs', type: 'vegan' },
            { name: 'Quinoa', calories: 120, protein: 4.4, carbs: 21, fat: 1.9, unit: '100g cooked', category: 'carbs', type: 'vegan' },
            { name: 'Whole Wheat Bread', calories: 247, protein: 13, carbs: 41, fat: 3.4, unit: '2 slices', category: 'carbs', type: 'vegetarian' },
            { name: 'Potato', calories: 77, protein: 2, carbs: 17, fat: 0.1, unit: '100g', category: 'carbs', type: 'vegan' },
            { name: 'Chapati', calories: 104, protein: 3, carbs: 20, fat: 2, unit: '1 piece', category: 'carbs', type: 'vegetarian' },
            { name: 'Basmati Rice', calories: 121, protein: 3, carbs: 25, fat: 0.4, unit: '100g cooked', category: 'carbs', type: 'vegan' }
        ],
        healthyFats: [
            { name: 'Avocado', calories: 160, protein: 2, carbs: 9, fat: 15, unit: '100g', category: 'fats', type: 'vegan' },
            { name: 'Almonds', calories: 579, protein: 21, carbs: 22, fat: 50, unit: '100g', category: 'fats', type: 'vegan' },
            { name: 'Peanut Butter', calories: 588, protein: 25, carbs: 20, fat: 50, unit: '100g', category: 'fats', type: 'vegan' },
            { name: 'Olive Oil', calories: 884, protein: 0, carbs: 0, fat: 100, unit: '1 tbsp', category: 'fats', type: 'vegan' },
            { name: 'Walnuts', calories: 654, protein: 15, carbs: 14, fat: 65, unit: '100g', category: 'fats', type: 'vegan' },
            { name: 'Chia Seeds', calories: 486, protein: 16.5, carbs: 42, fat: 30.7, unit: '100g', category: 'fats', type: 'vegan' },
            { name: 'Flax Seeds', calories: 534, protein: 18, carbs: 29, fat: 42, unit: '100g', category: 'fats', type: 'vegan' }
        ],
        vegetables: [
            { name: 'Broccoli', calories: 34, protein: 2.8, carbs: 7, fat: 0.4, unit: '100g', category: 'vegetable', type: 'vegan' },
            { name: 'Spinach', calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4, unit: '100g', category: 'vegetable', type: 'vegan' },
            { name: 'Carrot', calories: 41, protein: 0.9, carbs: 10, fat: 0.2, unit: '100g', category: 'vegetable', type: 'vegan' },
            { name: 'Bell Pepper', calories: 31, protein: 1, carbs: 6, fat: 0.3, unit: '100g', category: 'vegetable', type: 'vegan' },
            { name: 'Tomato', calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2, unit: '100g', category: 'vegetable', type: 'vegan' },
            { name: 'Cucumber', calories: 15, protein: 0.7, carbs: 3.6, fat: 0.1, unit: '100g', category: 'vegetable', type: 'vegan' },
            { name: 'Cauliflower', calories: 25, protein: 2, carbs: 5, fat: 0.3, unit: '100g', category: 'vegetable', type: 'vegan' },
            { name: 'Mushrooms', calories: 22, protein: 3.1, carbs: 3.3, fat: 0.3, unit: '100g', category: 'vegetable', type: 'vegan' }
        ],
        fruits: [
            { name: 'Apple', calories: 52, protein: 0.3, carbs: 14, fat: 0.2, unit: '1 medium', category: 'fruit', type: 'vegan' },
            { name: 'Banana', calories: 89, protein: 1.3, carbs: 23, fat: 0.4, unit: '1 medium', category: 'fruit', type: 'vegan' },
            { name: 'Orange', calories: 47, protein: 0.9, carbs: 12, fat: 0.1, unit: '1 medium', category: 'fruit', type: 'vegan' },
            { name: 'Berries', calories: 57, protein: 0.7, carbs: 14, fat: 0.3, unit: '100g', category: 'fruit', type: 'vegan' },
            { name: 'Grapes', calories: 69, protein: 0.7, carbs: 18, fat: 0.2, unit: '100g', category: 'fruit', type: 'vegan' },
            { name: 'Mango', calories: 60, protein: 0.8, carbs: 15, fat: 0.4, unit: '100g', category: 'fruit', type: 'vegan' }
        ]
    };
    
    // Diet selection elements
    const dietOptions = document.querySelectorAll('.select-diet');
    const customCaloriesSection = document.getElementById('customCaloriesSection');
    const customCaloriesInput = document.getElementById('customCalories');
    const calorieSlider = document.getElementById('calorieSlider');
    const generateDietBtn = document.getElementById('generateDietBtn');
    const recalculateBtn = document.getElementById('recalculateBtn');
    
    let selectedGoal = '';
    
    // Diet option selection
    dietOptions.forEach(option => {
        option.addEventListener('click', function() {
            selectedGoal = this.getAttribute('data-goal');
            
            // Update UI
            dietOptions.forEach(opt => {
                opt.closest('.diet-option-card').classList.remove('selected');
            });
            this.closest('.diet-option-card').classList.add('selected');
            
            // Show custom calories section
            customCaloriesSection.style.display = 'block';
            
            // Set default calories based on goal
            let baseCalories = parseInt(dailyCalories) || 2000;
            let goalCalories = baseCalories;
            
            switch(selectedGoal) {
                case 'bulking':
                    goalCalories = Math.round(baseCalories * 1.2); // 20% surplus
                    break;
                case 'cutting':
                    goalCalories = Math.round(baseCalories * 0.8); // 20% deficit
                    break;
                case 'maintenance':
                    goalCalories = baseCalories;
                    break;
            }
            
            // Ensure minimum and maximum limits
            goalCalories = Math.max(1200, Math.min(goalCalories, 5000));
            
            // Update inputs
            customCaloriesInput.value = goalCalories;
            calorieSlider.value = goalCalories;
            
            // Scroll to custom section
            customCaloriesSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
    });
    
    // Sync slider and input
    customCaloriesInput.addEventListener('input', function() {
        const value = parseInt(this.value) || 2000;
        const limitedValue = Math.min(Math.max(value, 1000), 5000);
        calorieSlider.value = limitedValue;
        customCaloriesInput.value = limitedValue;
        updateCaloriesDisplay(limitedValue);
    });
    
    calorieSlider.addEventListener('input', function() {
        const value = parseInt(this.value);
        customCaloriesInput.value = value;
        updateCaloriesDisplay(value);
    });
    
    // Update calories display function
    function updateCaloriesDisplay(calories) {
        caloriesDisplay.textContent = calories;
        caloriesSource.textContent = 'Custom value for ' + selectedGoal;
    }
    
    // Generate diet plan
    generateDietBtn.addEventListener('click', function() {
        const totalCalories = parseInt(customCaloriesInput.value) || 2000;
        const dietType = document.getElementById('dietType').value;
        const mealsPerDay = parseInt(document.getElementById('mealsPerDay').value);
        
        if (!selectedGoal) {
            alert('Please select a diet goal first');
            return;
        }
        
        if (totalCalories < 1000 || totalCalories > 5000) {
            alert('Please enter calories between 1000 and 5000');
            return;
        }
        
        // Generate diet plan with EXACT calorie calculation
        const dietPlan = generateExactCalorieDiet(totalCalories, selectedGoal, dietType, mealsPerDay);
        
        // Save diet plan to localStorage
        saveDietPlan(dietPlan);
        
        // Show diet plan in modal
        showDietPlanModal(dietPlan);
    });
    
    // Recalculate calories
    recalculateBtn.addEventListener('click', function() {
        window.location.href = 'calculate-calories.html';
    });
    
    // Food tag selection
    document.querySelectorAll('.food-tag').forEach(tag => {
        tag.addEventListener('click', function() {
            this.classList.toggle('active');
        });
    });
    
    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Clear user data
            localStorage.removeItem('userLoggedIn');
            localStorage.removeItem('userName');
            localStorage.removeItem('userEmail');
            localStorage.removeItem('userAge');
            localStorage.removeItem('userGender');
            localStorage.removeItem('userWeight');
            localStorage.removeItem('userHeight');
            localStorage.removeItem('dailyCalories');
            localStorage.removeItem('activityLevel');
            
            // Redirect to landing page
            window.location.href = 'index.html';
        });
    }
    
    // Auto-select based on saved data
    const savedGoal = localStorage.getItem('selectedGoal');
    if (savedGoal) {
        const targetOption = document.querySelector(`.select-diet[data-goal="${savedGoal}"]`);
        if (targetOption) {
            setTimeout(() => {
                targetOption.click();
            }, 500);
        }
    }
    
    // ==================== IMPROVED DIET PLAN FUNCTIONS ====================
    
    function generateExactCalorieDiet(totalCalories, goal, dietType, mealsPerDay) {
        console.log(`Generating EXACT diet plan: ${totalCalories} calories, ${goal} goal, ${dietType} type, ${mealsPerDay} meals`);
        
        // Macro distribution based on goal
        let macroRatios = {
            protein: 0.25,
            carbs: 0.50,
            fat: 0.25
        };
        
        switch(goal) {
            case 'bulking':
                macroRatios = { protein: 0.30, carbs: 0.50, fat: 0.20 };
                break;
            case 'cutting':
                macroRatios = { protein: 0.40, carbs: 0.40, fat: 0.20 };
                break;
        }
        
        // Adjust for diet type
        if (dietType === 'keto') {
            macroRatios = { protein: 0.25, carbs: 0.10, fat: 0.65 };
        } else if (dietType === 'vegetarian') {
            macroRatios = { protein: 0.25, carbs: 0.55, fat: 0.20 };
        } else if (dietType === 'vegan') {
            macroRatios = { protein: 0.20, carbs: 0.60, fat: 0.20 };
        }
        
        // Calculate macro grams EXACTLY
        const proteinGrams = Math.round((totalCalories * macroRatios.protein) / 4);
        const carbsGrams = Math.round((totalCalories * macroRatios.carbs) / 4);
        const fatGrams = Math.round((totalCalories * macroRatios.fat) / 9);
        
        // Calculate calories per meal EXACTLY
        const caloriesPerMeal = Math.round(totalCalories / mealsPerDay);
        
        // Generate meals with EXACT calorie distribution
        const meals = [];
        let remainingCalories = totalCalories;
        
        for (let i = 0; i < mealsPerDay; i++) {
            const mealName = getMealName(i, mealsPerDay);
            const isLastMeal = i === mealsPerDay - 1;
            
            // For last meal, use all remaining calories
            const mealTargetCalories = isLastMeal ? remainingCalories : caloriesPerMeal;
            
            const mealFoods = generateExactCalorieMeal(mealTargetCalories, dietType, goal);
            const mealTotalCalories = calculateTotalCalories(mealFoods);
            
            meals.push({
                name: mealName,
                foods: mealFoods,
                totalCalories: mealTotalCalories,
                protein: calculateTotalMacro(mealFoods, 'protein'),
                carbs: calculateTotalMacro(mealFoods, 'carbs'),
                fat: calculateTotalMacro(mealFoods, 'fat')
            });
            
            remainingCalories -= mealTotalCalories;
        }
        
        // Calculate ACTUAL totals from generated meals
        const actualTotalCalories = meals.reduce((sum, meal) => sum + meal.totalCalories, 0);
        const actualProtein = meals.reduce((sum, meal) => sum + meal.protein, 0);
        const actualCarbs = meals.reduce((sum, meal) => sum + meal.carbs, 0);
        const actualFat = meals.reduce((sum, meal) => sum + meal.fat, 0);
        
        // Create diet plan object
        const dietPlan = {
            goal: goal,
            targetCalories: totalCalories,
            actualCalories: actualTotalCalories,
            dietType: dietType,
            mealsPerDay: mealsPerDay,
            targetMacros: {
                protein: proteinGrams,
                carbs: carbsGrams,
                fat: fatGrams
            },
            actualMacros: {
                protein: Math.round(actualProtein * 10) / 10,
                carbs: Math.round(actualCarbs * 10) / 10,
                fat: Math.round(actualFat * 10) / 10
            },
            meals: meals,
            generatedAt: new Date().toISOString(),
            accuracy: Math.round((actualTotalCalories / totalCalories) * 100) + '%'
        };
        
        console.log('Diet Plan Accuracy:', dietPlan.accuracy);
        console.log('Target Calories:', totalCalories, 'Actual Calories:', actualTotalCalories);
        
        return dietPlan;
    }
    
    function generateExactCalorieMeal(targetCalories, dietType, goal) {
        let foods = [];
        let remainingCalories = targetCalories;
        
        // Filter foods based on diet type
        const availableFoods = getAllAvailableFoods(dietType);
        
        // Define meal structure based on goal
        const mealStructure = getMealStructure(goal, dietType);
        
        for (const category of mealStructure) {
            if (remainingCalories <= 0) break;
            
            const categoryFoods = availableFoods[category];
            if (!categoryFoods || categoryFoods.length === 0) continue;
            
            // Determine calories for this category
            let categoryCalories;
            if (category === 'vegetables' || category === 'fruits') {
                categoryCalories = Math.min(targetCalories * 0.15, remainingCalories);
            } else if (category === 'healthyFats') {
                categoryCalories = Math.min(targetCalories * 0.20, remainingCalories);
            } else {
                categoryCalories = Math.min(targetCalories * 0.40, remainingCalories);
            }
            
            // Ensure minimum calories for category
            categoryCalories = Math.max(categoryCalories, 50);
            
            // Select appropriate food
            const food = selectBestFood(categoryFoods, categoryCalories, goal);
            if (!food) continue;
            
            // Calculate quantity to match category calories
            const quantity = Math.max(0.5, (categoryCalories / food.calories));
            const adjustedQuantity = Math.round(quantity * 100) / 100;
            const foodCalories = Math.round(adjustedQuantity * food.calories);
            
            foods.push({
                ...food,
                quantity: adjustedQuantity,
                mealCalories: foodCalories,
                actualCalories: Math.round(adjustedQuantity * food.calories)
            });
            
            remainingCalories -= foodCalories;
        }
        
        // If we still have calories left, add more of existing foods
        if (remainingCalories > 50 && foods.length > 0) {
            // Distribute remaining calories proportionally
            const totalCurrentCalories = foods.reduce((sum, f) => sum + f.mealCalories, 0);
            
            foods = foods.map(food => {
                const proportion = food.mealCalories / totalCurrentCalories;
                const extraCalories = Math.round(remainingCalories * proportion);
                const extraQuantity = extraCalories / food.calories;
                
                return {
                    ...food,
                    quantity: Math.round((food.quantity + extraQuantity) * 100) / 100,
                    mealCalories: food.mealCalories + extraCalories
                };
            });
        }
        
        return foods;
    }
    
    function getAllAvailableFoods(dietType) {
        const filteredFoods = {};
        
        for (const category in foodDatabase) {
            filteredFoods[category] = foodDatabase[category].filter(food => {
                if (dietType === 'vegetarian') {
                    return food.type !== 'non-veg';
                } else if (dietType === 'vegan') {
                    return food.type === 'vegan';
                } else if (dietType === 'keto') {
                    return food.carbs < 10;
                }
                return true;
            });
        }
        
        return filteredFoods;
    }
    
    function getMealStructure(goal, dietType) {
        if (goal === 'cutting') {
            return ['highProtein', 'vegetables', 'healthyFats', 'fruits'];
        } else if (goal === 'bulking') {
            return ['highProtein', 'complexCarbs', 'healthyFats', 'vegetables'];
        } else {
            return ['highProtein', 'complexCarbs', 'vegetables', 'healthyFats', 'fruits'];
        }
    }
    
    function selectBestFood(foods, targetCalories, goal) {
        if (foods.length === 0) return null;
        
        // Sort foods based on goal
        if (goal === 'cutting') {
            // For cutting: prefer high protein, low calorie foods
            return foods.sort((a, b) => {
                const aScore = a.protein / a.calories;
                const bScore = b.protein / b.calories;
                return bScore - aScore;
            })[0];
        } else if (goal === 'bulking') {
            // For bulking: prefer higher calorie foods
            return foods.sort((a, b) => b.calories - a.calories)[0];
        } else {
            // For maintenance: balanced approach
            return foods[Math.floor(Math.random() * foods.length)];
        }
    }
    
    function getMealName(index, totalMeals) {
        const mealNames = ['Breakfast', 'Mid-Morning Snack', 'Lunch', 'Evening Snack', 'Dinner', 'Post-Dinner'];
        return mealNames[index] || `Meal ${index + 1}`;
    }
    
    function calculateTotalCalories(foods) {
        return Math.round(foods.reduce((total, food) => total + (food.mealCalories || 0), 0));
    }
    
    function calculateTotalMacro(foods, macro) {
        return Math.round(foods.reduce((total, food) => total + (food[macro] * (food.quantity || 1)), 0) * 10) / 10;
    }
    
    function saveDietPlan(dietPlan) {
        localStorage.setItem('currentDietPlan', JSON.stringify(dietPlan));
        localStorage.setItem('selectedGoal', dietPlan.goal);
        localStorage.setItem('dietCalories', dietPlan.targetCalories);
        localStorage.setItem('dietType', dietPlan.dietType);
        localStorage.setItem('mealsPerDay', dietPlan.mealsPerDay);
        
        const activePreferences = [];
        document.querySelectorAll('.food-tag.active').forEach(tag => {
            activePreferences.push(tag.getAttribute('data-preference'));
        });
        localStorage.setItem('foodPreferences', JSON.stringify(activePreferences));
        
        console.log('Diet plan saved to localStorage');
    }
    
    function showDietPlanModal(dietPlan) {
        // Calculate difference between target and actual
        const calorieDiff = dietPlan.actualCalories - dietPlan.targetCalories;
        const calorieAccuracy = Math.round((dietPlan.actualCalories / dietPlan.targetCalories) * 100);
        
        // Create modal
        const modal = document.createElement('div');
        modal.className = 'diet-plan-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
            padding: 20px;
        `;
        
        // Modal content
        modal.innerHTML = `
            <div class="modal-content" style="
                background: white;
                border-radius: 12px;
                max-width: 900px;
                width: 100%;
                max-height: 90vh;
                overflow-y: auto;
                padding: 30px;
                position: relative;
            ">
                <button class="modal-close" style="
                    position: absolute;
                    top: 15px;
                    right: 15px;
                    background: none;
                    border: none;
                    font-size: 24px;
                    cursor: pointer;
                    color: #666;
                ">&times;</button>
                
                <h2 style="color: var(--primary); margin-bottom: 10px;">
                    <i class="fas fa-utensils"></i> Your ${dietPlan.goal.charAt(0).toUpperCase() + dietPlan.goal.slice(1)} Diet Plan
                </h2>
                <p style="color: #666; margin-bottom: 25px;">
                    Target: ${dietPlan.targetCalories} calories | Actual: ${dietPlan.actualCalories} calories | Accuracy: ${dietPlan.accuracy}
                </p>
                
                <div class="plan-summary" style="
                    background: linear-gradient(135deg, var(--primary-light), var(--secondary-light));
                    padding: 25px;
                    border-radius: 10px;
                    margin-bottom: 25px;
                ">
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin-bottom: 20px;">
                        <div style="text-align: center;">
                            <div style="font-size: 0.9rem; color: rgba(0,0,0,0.7); margin-bottom: 5px;">Target vs Actual</div>
                            <div style="display: flex; align-items: center; justify-content: center; gap: 15px;">
                                <div>
                                    <div style="font-size: 1.8rem; font-weight: bold; color: var(--primary-dark);">${dietPlan.targetCalories}</div>
                                    <div style="font-size: 0.8rem; color: rgba(0,0,0,0.7);">Target</div>
                                </div>
                                <div style="font-size: 1.2rem; color: #666;">→</div>
                                <div>
                                    <div style="font-size: 1.8rem; font-weight: bold; color: ${calorieDiff > 0 ? '#4CAF50' : '#F44336'};">${dietPlan.actualCalories}</div>
                                    <div style="font-size: 0.8rem; color: rgba(0,0,0,0.7);">Actual</div>
                                </div>
                            </div>
                        </div>
                        <div style="text-align: center;">
                            <div style="font-size: 0.9rem; color: rgba(0,0,0,0.7); margin-bottom: 5px;">Macro Breakdown</div>
                            <div style="font-size: 1rem;">
                                <span style="color: #2196F3; font-weight: bold;">P:${dietPlan.actualMacros.protein}g</span> |
                                <span style="color: #4CAF50; font-weight: bold;">C:${dietPlan.actualMacros.carbs}g</span> |
                                <span style="color: #FF9800; font-weight: bold;">F:${dietPlan.actualMacros.fat}g</span>
                            </div>
                        </div>
                    </div>
                    
                    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px;">
                        <div style="text-align: center;">
                            <div style="font-size: 0.9rem; color: rgba(0,0,0,0.7);">Protein Accuracy</div>
                            <div style="font-size: 1.3rem; font-weight: bold; color: #2196F3;">
                                ${Math.round((dietPlan.actualMacros.protein / dietPlan.targetMacros.protein) * 100)}%
                            </div>
                        </div>
                        <div style="text-align: center;">
                            <div style="font-size: 0.9rem; color: rgba(0,0,0,0.7);">Carbs Accuracy</div>
                            <div style="font-size: 1.3rem; font-weight: bold; color: #4CAF50;">
                                ${Math.round((dietPlan.actualMacros.carbs / dietPlan.targetMacros.carbs) * 100)}%
                            </div>
                        </div>
                        <div style="text-align: center;">
                            <div style="font-size: 0.9rem; color: rgba(0,0,0,0.7);">Fat Accuracy</div>
                            <div style="font-size: 1.3rem; font-weight: bold; color: #FF9800;">
                                ${Math.round((dietPlan.actualMacros.fat / dietPlan.targetMacros.fat) * 100)}%
                            </div>
                        </div>
                        <div style="text-align: center;">
                            <div style="font-size: 0.9rem; color: rgba(0,0,0,0.7);">Overall Accuracy</div>
                            <div style="font-size: 1.3rem; font-weight: bold; color: var(--primary);">
                                ${dietPlan.accuracy}
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="meals-section">
                    <h3 style="margin-bottom: 20px; color: var(--text-dark);">
                        <i class="fas fa-concierge-bell"></i> Daily Meals (${dietPlan.mealsPerDay})
                    </h3>
                    
                    ${dietPlan.meals.map((meal, index) => `
                        <div class="meal-card" style="
                            background: #f8f9fa;
                            border-radius: 8px;
                            padding: 20px;
                            margin-bottom: 15px;
                            border-left: 4px solid var(--primary);
                        ">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                                <div>
                                    <h4 style="margin: 0; color: var(--primary); font-size: 1.2rem;">
                                        ${meal.name}
                                    </h4>
                                    <div style="font-size: 0.9rem; color: #666; margin-top: 5px;">
                                        Target: ${Math.round(dietPlan.targetCalories / dietPlan.mealsPerDay)} cal | Actual: ${meal.totalCalories} cal
                                    </div>
                                </div>
                                <div style="text-align: right;">
                                    <div style="font-size: 0.9rem; color: #666; margin-bottom: 5px;">
                                        P:${meal.protein.toFixed(1)}g C:${meal.carbs.toFixed(1)}g F:${meal.fat.toFixed(1)}g
                                    </div>
                                    <div style="font-size: 0.8rem; color: #4CAF50; font-weight: bold;">
                                        ${Math.round((meal.totalCalories / (dietPlan.targetCalories / dietPlan.mealsPerDay)) * 100)}% accurate
                                    </div>
                                </div>
                            </div>
                            
                            <div class="food-items">
                                ${meal.foods.map(food => `
                                    <div class="food-item" style="
                                        display: flex;
                                        justify-content: space-between;
                                        padding: 12px 0;
                                        border-bottom: 1px solid #eee;
                                        align-items: center;
                                    ">
                                        <div style="flex: 1;">
                                            <div style="display: flex; align-items: center; gap: 10px;">
                                                <strong style="font-size: 1rem;">${food.name}</strong>
                                                <span style="font-size: 0.85rem; color: #666; background: #f0f0f0; padding: 2px 8px; border-radius: 10px;">
                                                    ${food.category}
                                                </span>
                                            </div>
                                            <div style="font-size: 0.85rem; color: #666; margin-top: 5px;">
                                                ${food.quantity.toFixed(2)}x ${food.unit} • ${food.mealCalories} calories
                                            </div>
                                        </div>
                                        <div style="font-size: 0.85rem; color: #666; text-align: right;">
                                            <div>P:${(food.protein * food.quantity).toFixed(1)}g</div>
                                            <div>C:${(food.carbs * food.quantity).toFixed(1)}g</div>
                                            <div>F:${(food.fat * food.quantity).toFixed(1)}g</div>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div style="background: #f8f9fa; border-radius: 8px; padding: 20px; margin: 25px 0; border-left: 4px solid #4CAF50;">
                    <h4 style="color: #4CAF50; margin-bottom: 10px;">
                        <i class="fas fa-chart-line"></i> Diet Plan Summary
                    </h4>
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px;">
                        <div>
                            <div style="font-size: 0.9rem; color: #666;">Total Food Items</div>
                            <div style="font-size: 1.2rem; font-weight: bold; color: var(--text-dark);">
                                ${dietPlan.meals.reduce((total, meal) => total + meal.foods.length, 0)} items
                            </div>
                        </div>
                        <div>
                            <div style="font-size: 0.9rem; color: #666;">Average Calories/Meal</div>
                            <div style="font-size: 1.2rem; font-weight: bold; color: var(--text-dark);">
                                ${Math.round(dietPlan.actualCalories / dietPlan.mealsPerDay)} cal
                            </div>
                        </div>
                    </div>
                </div>
                
                <div style="display: flex; gap: 15px; margin-top: 30px; flex-wrap: wrap;">
                    <button class="save-diet-btn" style="
                        flex: 1;
                        min-width: 200px;
                        padding: 12px 20px;
                        background: var(--primary);
                        color: white;
                        border: none;
                        border-radius: 8px;
                        font-size: 1rem;
                        font-weight: 500;
                        cursor: pointer;
                        transition: background 0.3s;
                    ">
                        <i class="fas fa-save"></i> Save This Diet Plan
                    </button>
                    
                    <button class="print-diet-btn" style="
                        flex: 1;
                        min-width: 200px;
                        padding: 12px 20px;
                        background: white;
                        color: var(--primary);
                        border: 2px solid var(--primary);
                        border-radius: 8px;
                        font-size: 1rem;
                        font-weight: 500;
                        cursor: pointer;
                        transition: all 0.3s;
                    ">
                        <i class="fas fa-print"></i> Print Plan
                    </button>
                    
                    <button class="regenerate-btn" style="
                        flex: 1;
                        min-width: 200px;
                        padding: 12px 20px;
                        background: #4CAF50;
                        color: white;
                        border: none;
                        border-radius: 8px;
                        font-size: 1rem;
                        font-weight: 500;
                        cursor: pointer;
                        transition: all 0.3s;
                    ">
                        <i class="fas fa-redo"></i> Regenerate
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Close modal
        modal.querySelector('.modal-close').addEventListener('click', () => {
            modal.remove();
        });
        
        // Close on background click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
        
        // Save diet plan button
        modal.querySelector('.save-diet-btn').addEventListener('click', () => {
            localStorage.setItem('savedDietPlan', JSON.stringify(dietPlan));
            localStorage.setItem('lastSavedDiet', new Date().toISOString());
            
            // Update goals achieved
            const goalsAchieved = parseInt(localStorage.getItem('goalsAchieved') || '0');
            localStorage.setItem('goalsAchieved', (goalsAchieved + 1).toString());
            
            // Show success message
            const successMsg = `
                Diet plan saved successfully!\n\n
                📊 Accuracy: ${dietPlan.accuracy}\n
                🔥 Calories: ${dietPlan.actualCalories}/${dietPlan.targetCalories}\n
                💪 Protein: ${dietPlan.actualMacros.protein}g\n
                🍞 Carbs: ${dietPlan.actualMacros.carbs}g\n
                🥑 Fat: ${dietPlan.actualMacros.fat}g
            `;
            
            alert(successMsg);
            
            modal.remove();
            
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        });
        
        // Print button
        modal.querySelector('.print-diet-btn').addEventListener('click', () => {
            printDietPlan(dietPlan);
        });
        
        // Regenerate button
        modal.querySelector('.regenerate-btn').addEventListener('click', () => {
            modal.remove();
            generateDietBtn.click();
        });
    }
    
    function printDietPlan(dietPlan) {
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <html>
                <head>
                    <title>${dietPlan.goal.charAt(0).toUpperCase() + dietPlan.goal.slice(1)} Diet Plan</title>
                    <style>
                        body { font-family: Arial, sans-serif; padding: 20px; line-height: 1.6; }
                        .header { text-align: center; margin-bottom: 30px; padding-bottom: 20px; border-bottom: 2px solid #ddd; }
                        .meal { margin-bottom: 25px; border: 1px solid #ddd; padding: 20px; border-radius: 8px; page-break-inside: avoid; }
                        .food-item { display: flex; justify-content: space-between; margin: 8px 0; padding: 5px 0; border-bottom: 1px solid #eee; }
                        .summary { background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 30px 0; }
                        .macro-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; margin: 20px 0; }
                        .macro-item { text-align: center; padding: 15px; border-radius: 8px; }
                        .protein { background: #E3F2FD; color: #1976D2; }
                        .carbs { background: #E8F5E9; color: #388E3C; }
                        .fat { background: #FFF3E0; color: #F57C00; }
                        @media print {
                            .no-print { display: none; }
                            body { padding: 10px; font-size: 12px; }
                            .meal { border: 1px solid #ccc; }
                        }
                    </style>
                </head>
                <body>
                    <div class="header">
                        <h1>${dietPlan.goal.charAt(0).toUpperCase() + dietPlan.goal.slice(1)} Diet Plan</h1>
                        <p>Generated on ${new Date().toLocaleDateString()} | Target: ${dietPlan.targetCalories} cal | Actual: ${dietPlan.actualCalories} cal | Accuracy: ${dietPlan.accuracy}</p>
                    </div>
                    
                    <div class="summary">
                        <h3>Nutrition Summary</h3>
                        <div class="macro-grid">
                            <div class="macro-item protein">
                                <h4>Protein</h4>
                                <div style="font-size: 1.5rem; font-weight: bold;">${dietPlan.actualMacros.protein}g</div>
                                <small>Target: ${dietPlan.targetMacros.protein}g</small>
                            </div>
                            <div class="macro-item carbs">
                                <h4>Carbohydrates</h4>
                                <div style="font-size: 1.5rem; font-weight: bold;">${dietPlan.actualMacros.carbs}g</div>
                                <small>Target: ${dietPlan.targetMacros.carbs}g</small>
                            </div>
                            <div class="macro-item fat">
                                <h4>Fat</h4>
                                <div style="font-size: 1.5rem; font-weight: bold;">${dietPlan.actualMacros.fat}g</div>
                                <small>Target: ${dietPlan.targetMacros.fat}g</small>
                            </div>
                        </div>
                    </div>
                    
                    ${dietPlan.meals.map(meal => `
                        <div class="meal">
                            <h3>${meal.name} (${meal.totalCalories} calories)</h3>
                            <div style="color: #666; margin-bottom: 15px; font-size: 0.9rem;">
                                Protein: ${meal.protein.toFixed(1)}g | Carbs: ${meal.carbs.toFixed(1)}g | Fat: ${meal.fat.toFixed(1)}g
                            </div>
                            ${meal.foods.map(food => `
                                <div class="food-item">
                                    <span>
                                        <strong>${food.name}</strong><br>
                                        <small>${food.quantity.toFixed(2)}x ${food.unit}</small>
                                    </span>
                                    <span>
                                        ${food.mealCalories} cal<br>
                                        <small>P:${(food.protein * food.quantity).toFixed(1)}g C:${(food.carbs * food.quantity).toFixed(1)}g F:${(food.fat * food.quantity).toFixed(1)}g</small>
                                    </span>
                                </div>
                            `).join('')}
                        </div>
                    `).join('')}
                    
                    <div class="no-print" style="text-align: center; margin-top: 30px;">
                        <button onclick="window.print();" style="
                            padding: 12px 30px;
                            background: #007bff;
                            color: white;
                            border: none;
                            border-radius: 5px;
                            cursor: pointer;
                            font-size: 16px;
                        ">
                            Print This Plan
                        </button>
                    </div>
                </body>
            </html>
        `);
        printWindow.document.close();
    }
});