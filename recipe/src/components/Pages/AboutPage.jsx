// src/components/Pages/AboutPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <main className="pt-24 bg-slate-50">
      <div className="container mx-auto py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            About Tasty Recipes
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            it's not just Food, It's an Experience.
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-3xl font-semibold text-amber-600 mb-6">Our Story</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Tasty Recipes started from a simple idea: cooking should be a joyful and accessible experience for everyone. Born from a small kitchen and a passion for sharing, we set out to create a space where food lovers—from novice cooks to seasoned chefs—could find inspiration, share their creations, and celebrate the art of cooking.
          </p>

          <h2 className="text-3xl font-semibold text-amber-600 mb-6">What We Offer</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Our platform is more than just a collection of recipes. We provide:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-3 mb-8">
            <li>A diverse collection of recipes from all over the world, tested and perfected by our team.</li>
            <li>Easy-to-follow, step-by-step instructions with beautiful photography.</li>
            <li>A dynamic search and filtering system to help you find the perfect meal for any occasion.</li>
            <li>A passionate community of food enthusiasts who love to share tips and tricks.</li>
          </ul>

          <div className="text-center mt-10">
            <Link
              to="/recipes"
              className="bg-gradient-to-r from-amber-500 to-orange-500 text-white py-3 px-8 rounded-full font-semibold text-lg hover:from-orange-500 hover:to-amber-500 transition-all duration-300"
            >
              Explore Our Recipes
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}