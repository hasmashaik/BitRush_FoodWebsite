import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PriceFilter from '../components/PriceFilter';
import RestaurantCard from '../components/RestaurantCard';
import { restaurants } from '../utils/data';
import { FiArrowLeft, FiSearch } from 'react-icons/fi';

const Restaurants = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPrice, setSelectedPrice] = useState('');

  // Use the restaurants from data.js
  const filteredRestaurants = restaurants.filter(restaurant => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         restaurant.cuisine.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesPrice = true;
    if (selectedPrice) {
      const price = parseInt(restaurant.price.match(/\d+/)[0]);
      if (selectedPrice === '200-300') matchesPrice = price >= 200 && price <= 300;
      else if (selectedPrice === '300-400') matchesPrice = price >= 300 && price <= 400;
      else if (selectedPrice === '400-500') matchesPrice = price >= 400 && price <= 500;
      else if (selectedPrice === '500-600') matchesPrice = price >= 500 && price <= 600;
      else if (selectedPrice === '600-700') matchesPrice = price >= 600 && price <= 700;
      else if (selectedPrice === '700-800') matchesPrice = price >= 700 && price <= 800;
      else if (selectedPrice === '800-plus') matchesPrice = price >= 800;
    }
    
    return matchesSearch && matchesPrice;
  });

  return (
    <div className="restaurants-page">
      <Header />
      
      <div className="back-home" onClick={() => navigate('/')}>
        <FiArrowLeft /> Back to Home
      </div>

      <div className="restaurants-container">
        <div className="restaurants-header">
          <h1>Discover best restaurants</h1>
          
          <div className="search-container" style={{ maxWidth: '600px', margin: '0 auto 40px' }}>
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search restaurants by name or cuisine..."
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ paddingLeft: '50px' }}
            />
          </div>
        </div>

        {/* Price Filter */}
        <PriceFilter selectedPrice={selectedPrice} onPriceSelect={setSelectedPrice} />

        {/* Restaurants Grid */}
        <div className="restaurants-grid-enhanced">
          {filteredRestaurants.map(restaurant => (
            <RestaurantCard 
              key={restaurant.id} 
              restaurant={{
                id: restaurant.id,
                name: restaurant.name,
                cuisine: restaurant.cuisine,
                price: restaurant.price,
                distance: restaurant.distance,
                location: restaurant.location,
                rating: restaurant.rating,
                deliveryTime: restaurant.deliveryTime,
                image: restaurant.image
              }}
            />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Restaurants;