// import React from 'react';
// import Header from '../components/Header';
// import Footer from '../components/Footer';
// import FoodSlider from '../components/FoodSlider';
// import { FiSearch, FiMapPin } from 'react-icons/fi';
// import { Link } from 'react-router-dom';

// const Home = () => {
//   return (
//     <div className="home">
//       <Header />
      
//       {/* Hero Section with Dual Search */}
//       <section className="hero">
//         <div className="hero-content">
//           <h1>Order food & groceries. Discover best restaurants.</h1>
//           <p className="subtitle">Swiggy it!</p>
          
//           {/* Dual Search Bars */}
//           <div className="dual-search-container">
//             <div className="search-row">
//               <div className="search-item search-item-left">
//                 <FiMapPin className="search-icon-inside" />
//                 <input 
//                   type="text" 
//                   className="search-input-inside"
//                   placeholder="Enter your delivery location"
//                 />
//               </div>
              
//               <div className="search-item search-item-right">
//                 <FiSearch className="search-icon-inside" />
//                 <input 
//                   type="text" 
//                   className="search-input-inside"
//                   placeholder="Search for restaurant, item or more"
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Services Section */}
//       <section className="services-section">
//         <div className="services-grid">
//           <Link to="/restaurants" className="service-card">
//             <h3>FOOD DELIVERY</h3>
//             <p>FROM RESTAURANTS</p>
//             <p className="discount">UPTO 60% OFF</p>
//           </Link>
          
//           <Link to="/instamart" className="service-card">
//             <h3>INSTAMART</h3>
//             <p>INSTANT GROCERY</p>
//             <p className="discount">UPTO 60% OFF</p>
//           </Link>
          
//           <Link to="/dineout" className="service-card">
//             <h3>DINEOUT</h3>
//             <p>EAT OUT & SAVE MORE</p>
//             <p className="discount">UPTO 50% OFF</p>
//           </Link>
//         </div>
//       </section>

//       {/* Food Options with Slider */}
//       <section className="food-options">
//         <h2>Order our best food options</h2>
//         <FoodSlider />
//       </section>

//       {/* Cities Section */}
//       <section className="cities-section">
//         <h2>Cities with food delivery</h2>
//         <div className="cities-grid">
//           {[
//             "Bangalore", "Gurgaon", "Hyderabad", "Delhi", "Mumbai", 
//             "Pune", "Kolkata", "Chennai", "Ahmedabad", "Chandigarh", "Jaipur"
//           ].map((city, index) => (
//             <Link 
//               key={index} 
//               to={`/restaurants?city=${city.toLowerCase()}`}
//               className="city-link"
//             >
//               Order food online in {city}
//             </Link>
//           ))}
//         </div>
//       </section>

//       <Footer />
//     </div>
//   );
// };

// export default Home;

import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import FoodSlider from '../components/FoodSlider';
import InstamartCategories from '../components/InstamartCategories'; // Add this import
import { FiSearch, FiMapPin } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home">
      <Header />
      
      {/* Hero Section with Dual Search */}
      <section className="hero">
        <div className="hero-content">
          <h1>Order food & groceries. Discover best restaurants.</h1>
          <p className="subtitle">Swiggy it!</p>
          
          {/* Dual Search Bars */}
          <div className="dual-search-container">
            <div className="search-row">
              <div className="search-item search-item-left">
                <FiMapPin className="search-icon-inside" />
                <input 
                  type="text" 
                  className="search-input-inside"
                  placeholder="Enter your delivery location"
                />
              </div>
              
              <div className="search-item search-item-right">
                <FiSearch className="search-icon-inside" />
                <input 
                  type="text" 
                  className="search-input-inside"
                  placeholder="Search for restaurant, item or more"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="services-grid">
          <Link to="/restaurants" className="service-card">
            <h3>FOOD DELIVERY</h3>
            <p>FROM RESTAURANTS</p>
            <p className="discount">UPTO 60% OFF</p>
          </Link>
          
          <Link to="/instamart" className="service-card">
            <h3>INSTAMART</h3>
            <p>INSTANT GROCERY</p>
            <p className="discount">UPTO 60% OFF</p>
          </Link>
          
          <Link to="/dineout" className="service-card">
            <h3>DINEOUT</h3>
            <p>EAT OUT & SAVE MORE</p>
            <p className="discount">UPTO 50% OFF</p>
          </Link>
        </div>
      </section>

      {/* Food Options with Slider */}
      <section className="food-options">
        <h2>Order our best food options</h2>
        <FoodSlider />
      </section>

      {/* Instamart Categories Section - ADD THIS */}
      <InstamartCategories />

      {/* Cities Section */}
      <section className="cities-section">
        <h2>Cities with food delivery</h2>
        <div className="cities-grid">
          {[
            "Bangalore", "Gurgaon", "Hyderabad", "Delhi", "Mumbai", 
            "Pune", "Kolkata", "Chennai", "Ahmedabad", "Chandigarh", "Jaipur"
          ].map((city, index) => (
            <Link 
              key={index} 
              to={`/restaurants?city=${city.toLowerCase()}`}
              className="city-link"
            >
              Order food online in {city}
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;