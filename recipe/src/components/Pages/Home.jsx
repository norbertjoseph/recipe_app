// src/Pages/Home.jsx

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

// 1. Import all your images
import bgImage1 from '../../assets/img1.jpg';
import bgImage2 from '../../assets/img2.jpg';
import bgImage3 from '../../assets/img3.jpg';
import bgImage4 from '../../assets/img4.jpg';
import bgImage5 from '../../assets/img5.jpg';

const images = [bgImage1, bgImage2, bgImage3, bgImage4, bgImage5];

// 2. Define a SINGLE component for the page
export default function HomePage() {
  // 3. Put the state and effect logic INSIDE the component
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 2800);

    return () => clearInterval(intervalId);
  }, []);

  // 4. Return the correct JSX that uses the state
  return (
    <main
      className="hero-section"
      style={{ backgroundImage: `url(${images[currentImageIndex]})` }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content text-center text-white">
        <h1 className="text-5xl font-bold mb-4">Welcome to Tasty Recipes</h1>
        <p className="text-xl mb-8">
          Discover delicious recipes from around the world.
        </p>
        <Link
  to="/recipes"
  className="bg-gradient-to-r from-amber-500 to-orange-500 text-white py-3 px-8 rounded-full font-semibold text-lg hover:from-orange-500 hover:to-amber-500 transition-all duration-300"
>
  Explore Recipes
</Link>
      </div>
    </main>
  );
}