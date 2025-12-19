import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Restaurants from './pages/Restaurants';
import RestaurantDetail from './pages/RestaurantDetail'; // Changed from ProductDetail
import Instamart from './pages/Instamart';
import Dineout from './pages/Dineout';
import Cart from './pages/Cart';
import OrderPlaced from './pages/OrderPlaced';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/restaurants" element={<Restaurants />} />
        <Route path="/restaurant/:id" element={<RestaurantDetail />} /> {/* Updated route */}
        <Route path="/instamart" element={<Instamart />} />
        <Route path="/dineout" element={<Dineout />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/order-placed" element={<OrderPlaced />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </div>
  );
}

export default App;