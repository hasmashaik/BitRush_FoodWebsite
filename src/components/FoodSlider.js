import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const FoodSlider = () => {
  const sliderRef = useRef(null);
  const navigate = useNavigate();
  
  const foodItems = [
    { 
      id: 1,
      name: "Dosa", 
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop&q=80",
      restaurantId: 1
    },
    { 
      id: 2,
      name: "Idli", 
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbzAj_KH0XbCrSdtGWb2Osghwnb45WnQe5WA&s",
      restaurantId: 2
    },
    { 
      id: 3,
      name: "Poori", 
      image: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_960,w_960//InstamartAssets/aloo_poori.webp",
      restaurantId: 3
    },
    { 
      id: 4,
      name: "Vada", 
      image: "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_960,w_960//InstamartAssets/idli_vada.webp",
      restaurantId: 1
    },
    { 
      id: 5,
      name: "Chole Bhature", 
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqjup7RSR0F-cUo4LVcEhxRPIK2TVGIFhRtA&s",
      restaurantId: 2
    },
    { 
      id: 6,
      name: "Paratha", 
      image: "https://www.simplysogood.com/wp-content/uploads/2021/02/DSC_0093.jpg",
      restaurantId: 3
    },
    { 
      id: 7,
      name: "Bonda", 
      image: "https://manjulaskitchen.com/wp-content/uploads/mysore_bonda.jpg",
      restaurantId: 1
    },
    { 
      id: 8,
      name: "Pancake", 
      image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop&q=80",
      restaurantId: 2
    },
    { 
      id: 9,
      name: "Salad", 
      image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop&q=80",
      restaurantId: 3
    },
    { 
      id: 10,
      name: "Uthappam", 
      image: "https://images.squarespace-cdn.com/content/v1/64f5f0b520a312175e91aaa4/608fc3da-4378-4bcd-930f-de5fc53b6f5a/vecteezy_uttapam-or-uttappa-or-oothapam-is-a-healthy-breakfast-recipe_15933327_482.jpg?format=2500w",
      restaurantId: 1
    },
    { 
      id: 11,
      name: "Shakes", 
      image: "https://www.howtocookthat.net/public_html/wp-content/uploads/2016/06/freakshakes-2-550x309.jpg",
      restaurantId: 2
    },
    { 
      id: 12,
      name: "Tea", 
      image: "https://thewoods.net.in/wp-content/uploads/2021/02/tea.jpeg",
      restaurantId: 3
    }
  ];

  const scrollLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  const handleFoodClick = (restaurantId) => {
    navigate(`/restaurant/${restaurantId}`);
  };

  return (
    <div className="food-slider-container">
      <button className="slider-arrow left" onClick={scrollLeft}>
        <FiChevronLeft />
      </button>
      
      <div className="food-slider" ref={sliderRef}>
        {foodItems.map((item, index) => (
          <div 
            key={index} 
            className="food-card"
            onClick={() => handleFoodClick(item.restaurantId)}
          >
            <img src={item.image} alt={item.name} className="food-card-image" />
            <div className="food-card-name">{item.name}</div>
          </div>
        ))}
      </div>
      
      <button className="slider-arrow right" onClick={scrollRight}>
        <FiChevronRight />
      </button>
    </div>
  );
};

export default FoodSlider;