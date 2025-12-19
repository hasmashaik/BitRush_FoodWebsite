import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiStar, FiClock, FiMapPin, FiEye } from 'react-icons/fi';

const RestaurantCard = ({ restaurant }) => {
  const navigate = useNavigate();

  const handleViewClick = () => {
    navigate(`/restaurant/${restaurant.id}`);
  };

  return (
    <div className="restaurant-card-simplified">
      <img 
        src={restaurant.image} 
        alt={restaurant.name} 
        className="restaurant-card-image"
      />
      <div className="restaurant-card-content-simplified">
        <div className="restaurant-card-header-simplified">
          <div className="restaurant-card-name-simplified">{restaurant.name}</div>
          <div className="restaurant-card-rating-simplified">
            <FiStar size={14} /> {restaurant.rating}
          </div>
        </div>
        
        <p className="restaurant-card-cuisine-simplified">{restaurant.cuisine}</p>
        
        <div className="restaurant-card-details-simplified">
          <div className="restaurant-card-price-simplified">{restaurant.price}</div>
          <div className="restaurant-card-distance-simplified">
            <FiClock size={14} />
            <span>{restaurant.deliveryTime}</span>
          </div>
        </div>
        
        <div className="restaurant-card-location-simplified">
          <FiMapPin size={14} />
          <span>{restaurant.location}</span>
        </div>
        
        <button 
          className="view-restaurant-btn"
          onClick={handleViewClick}
        >
          <FiEye style={{ marginRight: '8px' }} /> View Restaurant
        </button>
      </div>
    </div>
  );
};

export default RestaurantCard;