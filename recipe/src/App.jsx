import React from "react";
import { BrowserRouter as Router, Routes, Route, Link,  NavLink } from 'react-router-dom';

// 1. Import recipes data and components from a single, correct path
import recipes from "./db";
import Footer from "./components/Footer";
import HomePage from "./components/Pages/Home";
import RecipesPage from "./components/Pages/RecipesPage";

import AboutPage from "./components/Pages/AboutPage";


// 2. The App component should only set up the routing structure
function App() {
  return (
    <Router>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/recipes" element={<RecipesPage recipes={recipes} />} />
          <Route path="/about" element={<AboutPage />} />
          {/* Example routes for other pages */}
          {/* <Route path="/about" element={<AboutPage />} /> */}
          {/* <Route path="/contact" element={<ContactPage />} /> */}
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;

// 3. The Header component needs to be updated to use <Link> for navigation
const Header = () => (
  <header className="bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md fixed top-0 w-full z-10">
    <div className="container mx-auto px-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold tracking-wide">
        Tasty Recipes
      </Link>
      <nav>
  <ul className="flex space-x-8 items-center text-white font-medium">
    <li>
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          isActive ? "text-amber-600 text-white font-semibold" : "hover:text-amber-600 transition-colors"
        }
      >
        Home
      </NavLink>
    </li>
    <li>
      <NavLink
        to="/recipes"
        className={({ isActive }) =>
          isActive ? "text-amber-600 font-semibold" : "hover:text-amber-600 transition-colors"
        }
      >
        Recipes
      </NavLink>
    </li>
    <li>
      <NavLink
        to="/about"
        className={({ isActive }) =>
          isActive ? "text-amber-600 font-semibold" : "hover:text-amber-600 transition-colors"
        }
      >
        About
      </NavLink>
    </li>
  </ul>
</nav>
    </div>
  </header>
);