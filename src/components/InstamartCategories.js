import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiShoppingBag, FiArrowRight } from 'react-icons/fi';

const InstamartCategories = () => {
  const navigate = useNavigate();

  const groceryCategories = [
    {
      id: 1,
      name: "Fresh Vegetables",
      icon: "🥦",
      description: "Farm-fresh veggies",
      color: "#4CAF50"
    },
    {
      id: 2,
      name: "Fresh Fruits",
      icon: "🍎",
      description: "Seasonal fruits",
      color: "#FF9800"
    },
    {
      id: 3,
      name: "Dairy, Bread & Eggs",
      icon: "🥚",
      description: "Daily essentials",
      color: "#FFEB3B"
    },
    {
      id: 4,
      name: "Rice, Atta & Dals",
      icon: "🌾",
      description: "Grains & pulses",
      color: "#795548"
    },
    {
      id: 5,
      name: "Masalas & Dry Fruits",
      icon: "🌰",
      description: "Spices & nuts",
      color: "#FF5722"
    },
    {
      id: 6,
      name: "Oils & Ghee",
      icon: "🫒",
      description: "Cooking essentials",
      color: "#FFC107"
    }
  ];

  const handleCategoryClick = (categoryId) => {
    navigate(`/instamart?category=${categoryId}`);
  };

  const handleShopAllClick = () => {
    navigate('/instamart');
  };

  return (
    <div className="instamart-categories-section">
      <div className="instamart-header">
        <div className="instamart-title">
          <FiShoppingBag className="instamart-icon" />
          <h2>Shop groceries on Instamart</h2>
        </div>
        <button className="shop-all-btn" onClick={handleShopAllClick}>
          Shop All <FiArrowRight />
        </button>
      </div>
      
      <p className="instamart-subtitle">Get fresh groceries delivered in 10-15 minutes</p>
      
      <div className="instamart-categories-grid">
        {groceryCategories.map((category) => (
          <div 
            key={category.id}
            className="instamart-category-card"
            onClick={() => handleCategoryClick(category.id)}
            style={{ '--category-color': category.color }}
          >
            <div className="category-icon" style={{ backgroundColor: `${category.color}20` }}>
              <span style={{ color: category.color, fontSize: '28px' }}>{category.icon}</span>
            </div>
            <div className="category-info">
              <h3 className="category-name">{category.name}</h3>
              <p className="category-description">{category.description}</p>
            </div>
            <div className="category-arrow">
              <FiArrowRight />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InstamartCategories;