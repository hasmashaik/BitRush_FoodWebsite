import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { FiArrowLeft, FiSearch, FiMapPin, FiDollarSign, FiClock, FiUsers } from 'react-icons/fi';

const Dineout = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const dineoutRestaurants = [
    {
      id: 1,
      name: "The Waffle Co.",
      cuisine: "Desserts • Ice Cream • Cafe",
      price: "₹400 for two",
      distance: "5.1 km",
      location: "Himayath Nagar, Hyderabad",
      rating: 4.2,
      offer: "Flat 30% off on pre-booking",
      timing: "11 AM - 11 PM",
      image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&h=300&fit=crop&q=80",
      features: ["Table booking", "Outdoor seating", "Free Wi-Fi", "Family friendly"]
    },
    {
      id: 2,
      name: "Grand Restaurant",
      cuisine: "North Indian • Chinese • Mughlai",
      price: "₹800 for two",
      distance: "2.9 km",
      location: "Nampally, Hyderabad",
      rating: 4.0,
      offer: "Flat 10% off on walk-in",
      timing: "12 PM - 11 PM",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop&q=80",
      features: ["Table booking", "Live music", "Premium dining", "Bar available"]
    },
    {
      id: 3,
      name: "Lacto Nile",
      cuisine: "Pizza • Fast Food • Italian",
      price: "₹300 for two",
      distance: "2.7 km",
      location: "Abids, Hyderabad",
      rating: 4.3,
      offer: "Flat 15% off on walk-in",
      timing: "10 AM - 12 AM",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop&q=80",
      features: ["Table booking", "Quick service", "Budget friendly", "Takeaway"]
    },
    {
      id: 4,
      name: "Paradise Biryani",
      cuisine: "Hyderabadi • Biryani • Indian",
      price: "₹600 for two",
      distance: "3.5 km",
      location: "Secunderabad, Hyderabad",
      rating: 4.5,
      offer: "Family meal deal 20% off",
      timing: "11 AM - 11 PM",
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&h=300&fit=crop&q=80",
      features: ["Table booking", "Traditional seating", "Large groups", "Vegetarian options"]
    },
    {
      id: 5,
      name: "Burger King",
      cuisine: "Burgers • American • Fast Food",
      price: "₹350 for two",
      distance: "4.2 km",
      location: "Banjara Hills, Hyderabad",
      rating: 4.1,
      offer: "Combo meal 15% off",
      timing: "10 AM - 11 PM",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop&q=80",
      features: ["Table booking", "Kids friendly", "Quick service", "Drive-thru"]
    },
    {
      id: 6,
      name: "Domino's Pizza",
      cuisine: "Pizza • Italian • Fast Food",
      price: "₹500 for two",
      distance: "3.8 km",
      location: "Madhapur, Hyderabad",
      rating: 4.0,
      offer: "Buy 1 Get 1 Free on pizzas",
      timing: "11 AM - 11 PM",
      image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=300&fit=crop&q=80",
      features: ["Table booking", "Takeaway", "Home delivery", "Party orders"]
    }
  ];

  const filteredRestaurants = dineoutRestaurants.filter(restaurant =>
    restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    restaurant.cuisine.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="dineout-page">
      <Header />
      
      <div className="back-home" onClick={() => navigate('/')}>
        <FiArrowLeft /> Back to Home
      </div>

      {/* Hero Section */}
      <div className="dineout-hero">
        <h1>Discover best restaurants on Dineout</h1>
        <p>Book tables at top restaurants and enjoy exclusive deals</p>
        
        <div className="instamart-search">
          <FiSearch style={{ 
            position: 'absolute', 
            left: '20px', 
            top: '50%', 
            transform: 'translateY(-50%)', 
            color: '#666' 
          }} />
          <input
            type="text"
            placeholder="Search restaurants for dine-out..."
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '50px' }}
          />
        </div>
      </div>

      {/* Restaurants Grid */}
      <div className="dineout-restaurants">
        {filteredRestaurants.map(restaurant => (
          <div key={restaurant.id} className="dineout-card">
            <div className="dineout-image-container">
              <img src={restaurant.image} alt={restaurant.name} className="dineout-image" />
              <div className="dineout-offer-badge">{restaurant.offer}</div>
            </div>
            
            <div className="dineout-content">
              <h3 className="dineout-name">{restaurant.name}</h3>
              <p className="dineout-cuisine">{restaurant.cuisine}</p>
              
              <div className="dineout-details-grid">
                <div className="dineout-detail-item">
                  <FiDollarSign />
                  <span>{restaurant.price}</span>
                </div>
                <div className="dineout-detail-item">
                  <FiMapPin />
                  <span>{restaurant.distance}</span>
                </div>
                <div className="dineout-detail-item">
                  <FiClock />
                  <span>{restaurant.timing}</span>
                </div>
                <div className="dineout-detail-item">
                  <FiUsers />
                  <span>Table for 2-6</span>
                </div>
              </div>
              
              <p className="dineout-location" style={{ color: 'var(--swiggy-gray)', fontSize: '14px' }}>
                <FiMapPin style={{ marginRight: '8px' }} />
                {restaurant.location}
              </p>
              
              <div className="dineout-features" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
                {restaurant.features.slice(0, 2).map((feature, index) => (
                  <span key={index} style={{ 
                    background: '#F8F8F8', 
                    padding: '6px 12px', 
                    borderRadius: '6px', 
                    fontSize: '12px', 
                    color: 'var(--swiggy-gray)' 
                  }}>
                    {feature}
                  </span>
                ))}
                {restaurant.features.length > 2 && (
                  <span style={{ 
                    background: '#F8F8F8', 
                    padding: '6px 12px', 
                    borderRadius: '6px', 
                    fontSize: '12px', 
                    color: 'var(--swiggy-gray)' 
                  }}>
                    +{restaurant.features.length - 2} more
                  </span>
                )}
              </div>
              
              <div className="dineout-actions">
                <button className="dineout-book-btn">
                  Book Table
                </button>
                <button className="dineout-menu-btn">
                  View Menu
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
};

export default Dineout;