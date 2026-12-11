
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
} from "react-router-dom";

import Cart from "./Cart";
import Login from "./Login";
import Register from "./Register";
import Checkout from "./Checkout";
import "./App.css";

// Find the correct available local image for each food.
function getFoodImage(food) {
  const name = (food.name || "").toLowerCase().trim();

  if (name.includes("biryani")) {
    if (name.includes("mutton")) return "/foods/mutton-biryani.jpg";
    if (name.includes("egg")) return "/foods/egg-biryani.jpg";
    if (name.includes("veg") || name.includes("paneer")) return "/foods/veg-biryani.jpg";
    if (name.includes("hyderabadi")) return "/foods/hyderabadi-biryani.jpg";
    if (name.includes("dum")) return "/foods/dum-biryani.jpg";
    if (name.includes("chicken")) return "/foods/chicken-biryani.jpg";
    return "/foods/hyderabadi-biryani.jpg";
  }

  if (name.includes("pizza")) {
    if (name.includes("margherita")) return "/foods/margherita-pizza.jpg";
    if (name.includes("cheese")) return "/foods/cheese-pizza.jpg";
    return "/foods/pizza.jpg";
  }

  if (name.includes("burger")) {
    if (name.includes("chicken")) return "/foods/chicken-burger.jpg";
    if (name.includes("cheese")) return "/foods/cheese-burger.jpg";
    return "/foods/burger.jpg";
  }

  if (name.includes("noodle")) return "/foods/noodles.jpg";
  if (name.includes("fried rice")) return "/foods/fried-rice.jpg";
  if (name.includes("manchurian")) return "/foods/manchurian.jpg";
  if (name.includes("spring roll")) return "/foods/spring-rolls.jpg";

  if (name.includes("masala dosa")) return "/foods/masala-dosa.jpg";
  if (name.includes("dosa")) return "/foods/dosa.jpg";
  if (name.includes("idli")) return "/foods/idli.jpg";

  if (
    name.includes("medu vada") ||
    name.includes("masala vada") ||
    name === "vada"
  ) return "/foods/vada.jpg";

  if (name.includes("samosa")) return "/foods/samosa.jpg";
  if (name.includes("fries") || name.includes("potato wedges")) return "/foods/french-fries.jpg";
  if (name.includes("pav bhaji")) return "/foods/pav-bhaji.jpg";

  if (name.includes("sandwich")) {
    if (name.includes("chicken")) return "/foods/chicken-sandwich.jpg";
    return "/foods/sandwich.jpg";
  }

  if (name.includes("donut")) return "/foods/donut.jpg";
  if (name.includes("cake")) return "/foods/cake.jpg";
  if (name.includes("gulab jamun")) return "/foods/gulab-jamun.jpg";
  if (name.includes("ice cream")) return "/foods/ice-cream.jpg";
  if (name.includes("milkshake")) return "/foods/milkshake.jpg";
  if (name.includes("juice")) return "/foods/juice.jpg";
  if (name.includes("salad")) return "/foods/salad.jpg";

  if (
    [
      "paneer butter masala",
      "palak paneer",
      "shahi paneer",
      "kadai paneer",
      "paneer tikka masala",
      "matar paneer",
    ].some((dishName) => name.includes(dishName))
  ) return "/foods/paneer.jpg";

  if (name.includes("butter chicken")) return "/foods/butter-chicken.jpg";

  return null;
}

// Food image component
function FoodImage({ food }) {
  const imageUrl = getFoodImage(food);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [imageUrl]);

  if (!imageUrl || failed) {
    return (
      <div className="food-image food-placeholder">
        🍽️
        <span>{food.name}</span>
      </div>
    );
  }

  return (
    <img
      src={imageUrl}
      alt={food.name}
      className="food-image"
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

const categories = [
  "All Items",
  "Veg",
  "Non-Veg",
  "Biryani",
  "Pizza",
  "Burgers",
  "Chinese",
  "South Indian",
  "Snacks",
  "Sandwiches",
  "Desserts",
  "Sweets",
  "Ice Cream",
  "Drinks",
];

function Home({ foods, addToCart, cartCount, user }) {
  const [selectedCategory, setSelectedCategory] = useState("All Items");
  const [search, setSearch] = useState("");

  const goToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const filteredFoods = foods.filter((food) => {
    const foodCategory = (food.category || "").trim().toLowerCase();
    const foodName = (food.name || "").toLowerCase();

    let matchesCategory = false;

    if (selectedCategory === "All Items") {
      matchesCategory = true;
    } else if (selectedCategory === "Pizza") {
      matchesCategory =
        foodCategory === "pizza" ||
        (foodCategory === "fast food" && foodName.includes("pizza"));
    } else {
      matchesCategory = foodCategory === selectedCategory.toLowerCase();
    }

    const matchesSearch =
      foodName.includes(search.toLowerCase()) ||
      (food.description || "").toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="app">
      <header className="navbar">

        {/* CLICKABLE FOODIE LOGO */}
        <Link
          to="/"
          className="foodie-logo"
          onClick={goToTop}
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <h1>Foodie</h1>
        </Link>

        <nav>
          <Link to="/" onClick={goToTop}>Home</Link>
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="navbar-actions">
          {user ? (
            <span className="welcome-user">Welcome, {user.name}!</span>
          ) : (
            <Link to="/login">
              <button type="button" className="cart-btn">Login</button>
            </Link>
          )}

          <Link to="/cart">
            <button type="button" className="cart-btn">
              Cart ({cartCount})
            </button>
          </Link>
        </div>
      </header>

      <section className="hero">
        <div className="hero-content">
          <p className="tagline">Fresh food, delivered to you</p>

          <h2>
            Delicious Food
            <br />
            Delivered Fast
          </h2>

          <p>
            Order your favorite meals from the best restaurants near you.
          </p>

          <button
            type="button"
            className="order-btn"
            onClick={() => {
              document.getElementById("menu")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }}
          >
            Order Now
          </button>
        </div>
      </section>

      <section className="menu" id="menu">
        <h2>Explore Our Menu</h2>

        <input
          className="food-search"
          type="text"
          placeholder="Search for food..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="menu-layout">
          <aside className="category-sidebar">
            <h3>Categories</h3>

            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={
                  selectedCategory === category
                    ? "category-btn active-category"
                    : "category-btn"
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </aside>

          <div className="menu-products">
            <h3 className="selected-category-title">{selectedCategory}</h3>

            <div className="food-list">
              {filteredFoods.map((food) => (
                <div className="food-card" key={food._id || food.name}>
                  <FoodImage food={food} />

                  <h3>{food.name}</h3>
                  <p>{food.description}</p>
                  <h4>₹{food.price}</h4>

                  <button type="button" onClick={() => addToCart(food)}>
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>

            {filteredFoods.length === 0 && (
              <p className="no-food-message">
                No food items found in this category.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">
        <div className="about-heading">
          <span className="about-tag">A LITTLE ABOUT US</span>
          <h2>Good Food. Good Mood. <span>Good Times.</span></h2>
          <p>
            Welcome to Foodie, where every meal is made to bring a little
            happiness to your day!
          </p>
        </div>

        <div className="about-content">
          <div className="about-story">
            <h3>We bring your cravings to life!</h3>
            <p>
              Foodie makes it easy to discover and order delicious food.
              Whether you are craving spicy biryani, cheesy pizza, tasty
              burgers, traditional South Indian dishes or something sweet,
              we bring your favorites together in one place.
            </p>
            <p>
              Our goal is to make your food ordering experience simple,
              enjoyable and convenient. Choose your favorite dishes,
              add them to your cart and get ready to enjoy!
            </p>

            <button
              type="button"
              className="about-menu-btn"
              onClick={() => {
                document.getElementById("menu")?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }}
            >
              Explore Our Menu
            </button>
          </div>

          <div className="about-features">
            <div className="about-feature">
              <span className="feature-icon">🍕</span>
              <div>
                <h4>Lots of Choices</h4>
                <p>Explore different dishes and food categories.</p>
              </div>
            </div>

            <div className="about-feature">
              <span className="feature-icon">❤️</span>
              <div>
                <h4>Made for Food Lovers</h4>
                <p>Find something delicious for every craving.</p>
              </div>
            </div>

            <div className="about-feature">
              <span className="feature-icon">🛒</span>
              <div>
                <h4>Easy Ordering</h4>
                <p>Choose your food and order with just a few clicks.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section" id="contact">
        <span className="about-tag">WE WOULD LOVE TO HEAR FROM YOU</span>
        <h2>Let's Make Your Day <span>Delicious!</span></h2>
        <p>
          Have a question or feedback? We'd love to hear from you.
          Thank you for choosing Foodie!
        </p>
        <a href="#menu" className="contact-menu-link">
          Explore Foodie Menu →
        </a>
      </section>

      <footer className="site-footer">
        <h2>Foodie</h2>
        <p>Made with ❤️ for food lovers.</p>
        <span>© {new Date().getFullYear()} Foodie. All rights reserved.</span>
      </footer>
    </div>
  );
}

function AppContent() {
  const [foods, setFoods] = useState([]);
  const [cart, setCart] = useState([]);

  const [user] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/foods")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch foods");
        }
        return response.json();
      })
      .then((data) => setFoods(data))
      .catch((error) => {
        console.error("Error fetching foods:", error);
      });
  }, []);

  const addToCart = (food) => {
    setCart((previousCart) => {
      const existingFood = previousCart.find(
        (item) => item._id === food._id
      );

      if (existingFood) {
        return previousCart.map((item) =>
          item._id === food._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...previousCart,
        {
          ...food,
          image: getFoodImage(food) || food.image,
          quantity: 1,
        },
      ];
    });

    navigate("/cart");
  };

  const increaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item._id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item._id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item._id !== id)
    );
  };

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home
            foods={foods}
            addToCart={addToCart}
            cartCount={cartCount}
            user={user}
          />
        }
      />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/cart"
        element={
          <Cart
            cart={cart}
            increaseQuantity={increaseQuantity}
            decreaseQuantity={decreaseQuantity}
            removeFromCart={removeFromCart}
          />
        }
      />

      <Route
        path="/checkout"
        element={
          <Checkout
            cart={cart}
            clearCart={() => setCart([])}
          />
        }
      />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
