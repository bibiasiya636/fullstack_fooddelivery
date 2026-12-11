
const mongoose = require("mongoose");
require("dotenv").config();

const Food = require("./models/Food");

const foodCategories = {
  "Veg": [
    "Paneer Butter Masala", "Palak Paneer", "Shahi Paneer",
    "Kadai Paneer", "Paneer Tikka Masala", "Malai Kofta",
    "Veg Kolhapuri", "Mix Veg Curry", "Aloo Gobi",
    "Chana Masala", "Dal Makhani", "Dal Tadka",
    "Matar Paneer", "Mushroom Masala", "Veg Handi",
    "Paneer Bhurji", "Baingan Bharta", "Bhindi Masala",
    "Aloo Matar", "Veg Korma", "Navratan Korma",
    "Dum Aloo", "Jeera Aloo", "Rajma Masala",
    "Veg Pulao", "Paneer Pulao", "Veg Fried Rice",
    "Mushroom Curry", "Corn Masala", "Veg Thali"
  ],

  "Non-Veg": [
    "Chicken Curry", "Butter Chicken", "Kadai Chicken",
    "Chicken Tikka Masala", "Chicken Korma", "Chicken Chettinad",
    "Chicken Pepper Fry", "Chicken 65", "Chilli Chicken",
    "Chicken Manchurian", "Chicken Lollipop", "Tandoori Chicken",
    "Chicken Roast", "Chicken Masala", "Garlic Chicken",
    "Mutton Curry", "Mutton Rogan Josh", "Mutton Korma",
    "Mutton Pepper Fry", "Mutton Sukka", "Fish Curry",
    "Fish Fry", "Fish Tikka", "Prawn Masala",
    "Prawn Fry", "Egg Curry", "Egg Bhurji",
    "Boiled Egg Masala", "Chicken Keema", "Non-Veg Thali"
  ],

  "Biryani": [
    "Hyderabadi Chicken Biryani", "Dum Chicken Biryani",
    "Lucknowi Chicken Biryani", "Kolkata Chicken Biryani",
    "Andhra Chicken Biryani", "Thalassery Chicken Biryani",
    "Mutton Dum Biryani", "Hyderabadi Mutton Biryani",
    "Egg Biryani", "Fish Biryani", "Prawn Biryani",
    "Chicken Boneless Biryani", "Chicken Tikka Biryani",
    "Chicken 65 Biryani", "Special Chicken Biryani",
    "Family Chicken Biryani", "Mini Chicken Biryani",
    "Veg Dum Biryani", "Paneer Biryani", "Mushroom Biryani",
    "Hyderabadi Veg Biryani", "Kashmiri Veg Biryani",
    "Soya Biryani", "Baby Corn Biryani", "Jackfruit Biryani",
    "Jeera Rice Biryani", "Keema Biryani", "Mixed Biryani",
    "Special Mutton Biryani", "Family Biryani Combo"
  ],

  "Pizza": [
    "Margherita Pizza", "Farmhouse Pizza", "Veggie Delight Pizza",
    "Paneer Tikka Pizza", "Cheese Burst Pizza", "Double Cheese Pizza",
    "Corn Cheese Pizza", "Mushroom Pizza", "Onion Pizza",
    "Capsicum Pizza", "Mexican Pizza", "Peri Peri Pizza",
    "Tandoori Paneer Pizza", "Achari Paneer Pizza",
    "Spicy Veg Pizza", "Classic Veg Pizza", "BBQ Veg Pizza",
    "Chicken Tikka Pizza", "Chicken Supreme Pizza",
    "BBQ Chicken Pizza", "Peri Peri Chicken Pizza",
    "Pepperoni Pizza", "Chicken Sausage Pizza",
    "Spicy Chicken Pizza", "Cheese Chicken Pizza",
    "Keema Chicken Pizza", "Double Chicken Pizza",
    "Seafood Pizza", "Prawn Pizza", "Special Foodie Pizza"
  ],

  "Burgers": [
    "Classic Veg Burger", "Cheese Veg Burger", "Aloo Tikki Burger",
    "Paneer Burger", "Crispy Veg Burger", "Mexican Veg Burger",
    "Peri Peri Veg Burger", "Mushroom Burger", "Corn Cheese Burger",
    "Double Patty Veg Burger", "Spicy Veg Burger", "Maharaja Veg Burger",
    "Classic Chicken Burger", "Crispy Chicken Burger",
    "Chicken Cheese Burger", "Grilled Chicken Burger",
    "Peri Peri Chicken Burger", "BBQ Chicken Burger",
    "Double Chicken Burger", "Spicy Chicken Burger",
    "Chicken Tikka Burger", "Chicken Zinger Burger",
    "Maharaja Chicken Burger", "Fish Burger", "Egg Burger",
    "Chicken Tower Burger", "Smoky Chicken Burger",
    "Tandoori Chicken Burger", "Jumbo Chicken Burger",
    "Foodie Special Burger"
  ],

  "Chinese": [
    "Veg Hakka Noodles", "Chicken Hakka Noodles",
    "Veg Schezwan Noodles", "Chicken Schezwan Noodles",
    "Veg Fried Rice", "Chicken Fried Rice", "Egg Fried Rice",
    "Schezwan Fried Rice", "Veg Manchurian", "Chicken Manchurian",
    "Gobi Manchurian", "Chilli Paneer", "Chilli Chicken",
    "Honey Chilli Potato", "Veg Spring Rolls", "Chicken Spring Rolls",
    "Crispy Corn", "Dragon Chicken", "Schezwan Paneer",
    "Mushroom Manchurian", "Garlic Noodles", "Singapore Noodles",
    "American Chopsuey", "Veg Momos", "Chicken Momos",
    "Paneer Momos", "Chicken Lollipop", "Chinese Bhel",
    "Hot Garlic Chicken", "Mixed Fried Rice"
  ],

  "South Indian": [
    "Plain Dosa", "Masala Dosa", "Mysore Masala Dosa",
    "Rava Dosa", "Onion Dosa", "Ghee Roast Dosa",
    "Paper Dosa", "Set Dosa", "Podi Dosa",
    "Paneer Dosa", "Cheese Dosa", "Ragi Dosa",
    "Idli Sambar", "Thatte Idli", "Ghee Podi Idli",
    "Mini Idli", "Medu Vada", "Masala Vada",
    "Uttapam", "Onion Uttapam", "Tomato Uttapam",
    "Pongal", "Ven Pongal", "Curd Rice",
    "Lemon Rice", "Tamarind Rice", "Bisibele Bath",
    "Upma", "Poori Masala", "South Indian Meals"
  ],

  "Snacks": [
    "Samosa", "Onion Pakoda", "Mirchi Bajji",
    "Aloo Bonda", "Paneer Pakoda", "Bread Pakoda",
    "French Fries", "Peri Peri Fries", "Potato Wedges",
    "Veg Cutlet", "Chicken Cutlet", "Chicken Nuggets",
    "Cheese Balls", "Corn Cheese Nuggets", "Spring Rolls",
    "Pav Bhaji", "Vada Pav", "Dabeli",
    "Pani Puri", "Sev Puri", "Bhel Puri",
    "Masala Puri", "Dahi Puri", "Aloo Tikki",
    "Chilli Potato", "Garlic Bread", "Cheese Garlic Bread",
    "Popcorn Chicken", "Chicken Fingers", "Foodie Special Snack Box"
  ],

  "Sandwiches": [
    "Veg Sandwich", "Cheese Sandwich", "Grilled Veg Sandwich",
    "Club Sandwich", "Paneer Sandwich", "Corn Cheese Sandwich",
    "Bombay Sandwich", "Masala Sandwich", "Cucumber Sandwich",
    "Tomato Cheese Sandwich", "Mushroom Sandwich",
    "Peri Peri Veg Sandwich", "Mexican Sandwich",
    "Tandoori Paneer Sandwich", "Aloo Sandwich",
    "Chocolate Sandwich", "Peanut Butter Sandwich",
    "Chicken Sandwich", "Grilled Chicken Sandwich",
    "Chicken Cheese Sandwich", "Chicken Club Sandwich",
    "Chicken Tikka Sandwich", "BBQ Chicken Sandwich",
    "Spicy Chicken Sandwich", "Egg Sandwich",
    "Egg Cheese Sandwich", "Tuna Sandwich",
    "Chicken Mayo Sandwich", "Double Chicken Sandwich",
    "Foodie Special Sandwich"
  ],

  "Desserts": [
    "Chocolate Brownie", "Chocolate Lava Cake",
    "Chocolate Mousse", "Chocolate Pudding",
    "Vanilla Pudding", "Caramel Custard", "Fruit Custard",
    "Apple Pie", "Blueberry Cheesecake", "New York Cheesecake",
    "Chocolate Cheesecake", "Red Velvet Cake",
    "Black Forest Cake", "White Forest Cake",
    "Chocolate Truffle Cake", "Pineapple Cake",
    "Strawberry Cake", "Butterscotch Cake",
    "Tiramisu", "Banoffee Pie", "Donut",
    "Chocolate Donut", "Cupcake", "Chocolate Cupcake",
    "Waffles", "Chocolate Waffles", "Pancakes",
    "Chocolate Pancakes", "Fruit Tart", "Foodie Special Dessert"
  ],

  "Sweets": [
    "Gulab Jamun", "Rasgulla", "Rasmalai",
    "Kaju Katli", "Badam Katli", "Motichoor Laddu",
    "Besan Laddu", "Boondi Laddu", "Mysore Pak",
    "Soan Papdi", "Jalebi", "Rabri",
    "Malpua", "Peda", "Milk Cake",
    "Kalakand", "Kaju Roll", "Coconut Barfi",
    "Badam Halwa", "Moong Dal Halwa", "Gajar Halwa",
    "Sooji Halwa", "Carrot Barfi", "Pista Barfi",
    "Dry Fruit Laddu", "Cham Cham", "Sandesh",
    "Imarti", "Shahi Tukda", "Special Sweet Box"
  ],

  "Ice Cream": [
    "Vanilla Ice Cream", "Chocolate Ice Cream",
    "Strawberry Ice Cream", "Butterscotch Ice Cream",
    "Mango Ice Cream", "Pista Ice Cream", "Black Currant Ice Cream",
    "Kesar Pista Ice Cream", "Coffee Ice Cream",
    "Cookies and Cream Ice Cream", "Mint Chocolate Ice Cream",
    "Caramel Ice Cream", "Kulfi Ice Cream", "Malai Kulfi",
    "Matka Kulfi", "Chocolate Chip Ice Cream",
    "Oreo Ice Cream", "Brownie Ice Cream",
    "Cotton Candy Ice Cream", "Tender Coconut Ice Cream",
    "Rajbhog Ice Cream", "Sitaphal Ice Cream",
    "Anjeer Ice Cream", "Dry Fruit Ice Cream",
    "Rainbow Ice Cream", "Chocolate Sundae",
    "Vanilla Sundae", "Brownie Sundae",
    "Fruit Sundae", "Foodie Special Sundae"
  ],

  "Drinks": [
    "Fresh Lime Soda", "Sweet Lime Juice", "Orange Juice",
    "Apple Juice", "Mango Juice", "Watermelon Juice",
    "Pineapple Juice", "Pomegranate Juice", "Mosambi Juice",
    "Grape Juice", "Banana Milkshake", "Mango Milkshake",
    "Chocolate Milkshake", "Strawberry Milkshake",
    "Vanilla Milkshake", "Oreo Milkshake", "Cold Coffee",
    "Iced Coffee", "Hot Coffee", "Hot Chocolate",
    "Masala Tea", "Ginger Tea", "Lemon Tea",
    "Sweet Lassi", "Salted Lassi", "Mango Lassi",
    "Rose Milk", "Badam Milk", "Buttermilk", "Falooda"
  ]
};

const priceRanges = {
  "Veg": [90, 240],
  "Non-Veg": [120, 320],
  "Biryani": [140, 350],
  "Pizza": [149, 399],
  "Burgers": [79, 249],
  "Chinese": [99, 280],
  "South Indian": [40, 180],
  "Snacks": [40, 180],
  "Sandwiches": [70, 220],
  "Desserts": [80, 250],
  "Sweets": [40, 180],
  "Ice Cream": [50, 180],
  "Drinks": [30, 150]
};

async function seedFoods() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing from your backend .env file.");
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected!");

    const existingFoods = await Food.find({}, "name");
    const existingNames = new Set(
      existingFoods.map((food) => food.name.trim().toLowerCase())
    );

    const newFoods = [];

    for (const [category, names] of Object.entries(foodCategories)) {
      const [minimumPrice, maximumPrice] = priceRanges[category];

      names.forEach((name, index) => {
        if (existingNames.has(name.toLowerCase())) {
          return;
        }

        const price =
          minimumPrice +
          ((index * 17 + name.length * 3) %
            (maximumPrice - minimumPrice + 1));

        newFoods.push({
          name,
          description: `${name} prepared fresh with delicious ingredients.`,
          price,
          image: "",
          category
        });

        existingNames.add(name.toLowerCase());
      });
    }

    if (newFoods.length === 0) {
      console.log("All food products are already in your database!");
      return;
    }

    await Food.insertMany(newFoods);

    console.log(`${newFoods.length} new food products added successfully!`);
    console.log("Food categories are ready!");
  } catch (error) {
    console.error("Error adding food products:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB connection closed.");
  }
}

seedFoods();
