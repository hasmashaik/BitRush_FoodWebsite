import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { FiArrowLeft, FiSearch, FiShoppingBag, FiTruck, FiShoppingCart, FiPlus, FiMinus, FiX, FiClock, FiCheck } from 'react-icons/fi';

const Instamart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState('');
  const [searchParams] = useSearchParams();
  const categoryId = searchParams.get('category');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [showProductModal, setShowProductModal] = useState(false);
  const [currentCategoryProducts, setCurrentCategoryProducts] = useState([]);

  // Grocery data with products (same as before)
  const groceryCategories = [
    {
      id: 1,
      name: "Fresh Vegetables",
      icon: "🥦",
      color: "#4CAF50",
      products: [
        { id: 101, name: "Tomatoes", price: 30, unit: "kg", image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=200&h=200&fit=crop&q=80" },
        { id: 102, name: "Onions", price: 25, unit: "kg", image: "https://images.unsplash.com/photo-1580201092675-a0a6a6cafbb1?w=200&h=200&fit=crop&q=80" },
        { id: 103, name: "Potatoes", price: 20, unit: "kg", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=200&h=200&fit=crop&q=80" },
        { id: 104, name: "Carrots", price: 40, unit: "kg", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8zSThjIpHAIK4zqOR6UMQpvLCsFkuEhUVlQ&s" },
        { id: 105, name: "Bell Peppers", price: 60, unit: "kg", image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=200&h=200&fit=crop&q=80" },
        { id: 106, name: "Broccoli", price: 50, unit: "piece", image: "https://www.fervalle.com/wp-content/uploads/2022/07/Green-Broccoli-Transparent-Images-PNG.png" }
      ]
    },
    {
      id: 2,
      name: "Fresh Fruits",
      icon: "🍎",
      color: "#FF9800",
      products: [
        { id: 201, name: "Apples", price: 80, unit: "kg", image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=200&h=200&fit=crop&q=80" },
        { id: 202, name: "Bananas", price: 40, unit: "dozen", image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=200&h=200&fit=crop&q=80" },
        { id: 203, name: "Oranges", price: 60, unit: "kg", image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=200&h=200&fit=crop&q=80" },
        { id: 204, name: "Grapes", price: 90, unit: "kg", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9olx0hyCc06-HllJMtHTvw8SawEAHl600JQ&s" },
        { id: 205, name: "Mangoes", price: 120, unit: "kg", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSe4OzPMUZFtQ-TJxNf5k37h07WhwkJjgkezQ&s" },
        { id: 206, name: "Watermelon", price: 40, unit: "kg", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6ms97iFda37fVkRGHy9lOcaiS1o8ZgUzRfw&s" }
      ]
    },
    {
      id: 3,
      name: "Dairy, Bread & Eggs",
      icon: "🥚",
      color: "#FFEB3B",
      products: [
        { id: 301, name: "Milk", price: 25, unit: "liter", image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=200&h=200&fit=crop&q=80" },
        { id: 302, name: "Cheese", price: 200, unit: "200g", image: "https://static.toiimg.com/thumb/msid-82065684,width-400,resizemode-4,imgsize-386377/82065684.jpg" },
        { id: 303, name: "Olive Oil", price: 50, unit: "100g", image: "https://olivelife.in/wp-content/uploads/2024/06/Extra-Vigin-Olive-oil-300x400.webp" },
        { id: 304, name: "Bread", price: 40, unit: "pack", image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=200&h=200&fit=crop&q=80" },
        { id: 305, name: "Eggs", price: 60, unit: "dozen", image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=200&h=200&fit=crop&q=80" },
        { id: 306, name: "Yogurt", price: 30, unit: "200g", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJp-VKKjeo3AmghUNDxn2wKCWGtGsrgRKZyg&s" }
      ]
    },
    {
      id: 4,
      name: "Rice, Atta & Dals",
      icon: "🌾",
      color: "#795548",
      products: [
        { id: 401, name: "Basmati Rice", price: 120, unit: "kg", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&h=200&fit=crop&q=80" },
        { id: 402, name: "Wheat Flour", price: 50, unit: "kg", image: "https://4.imimg.com/data4/DI/SK/MY-20338193/pure-wheat-flour-1000x1000.jpg" },
        { id: 403, name: "Toor Dal", price: 140, unit: "kg", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzvZuD5CqFM-KcGjSaubSHRDl2vJTKeoXxCw&s" },
        { id: 404, name: "Moong Dal", price: 130, unit: "kg", image: "https://www.vegrecipesofindia.com/wp-content/uploads/2023/08/moong-dal.jpg" },
        { id: 405, name: "Chana Dal", price: 110, unit: "kg", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5-y7qI4DSO4MeQtTosH8IgZIgRA84Rawitw&s" },
        { id: 406, name: "Masoor Dal", price: 100, unit: "kg", image: "https://gonefarmers.com/cdn/shop/products/image_cc51f8bf-501f-4ae7-a546-3a579299ca9d_540x.jpg?v=1596652176" }
      ]
    }
  ];

  // Handle category selection from URL
  useEffect(() => {
    if (categoryId) {
      const category = groceryCategories.find(cat => cat.id === parseInt(categoryId));
      if (category) {
        setSelectedCategory(category);
        setTimeout(() => {
          const element = document.getElementById(`category-${categoryId}`);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 300);
      }
    }
  }, [categoryId]);

  const filteredCategories = groceryCategories.filter(category =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    category.products.some(product => product.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    navigate(`/instamart?category=${category.id}`, { replace: true });
  };

  const handleShopNow = (category) => {
    setCurrentCategoryProducts(category.products.map(product => ({
      ...product,
      quantity: 0
    })));
    setSelectedCategory(category);
    setShowProductModal(true);
  };

  const updateProductQuantity = (productId, newQuantity) => {
    setCurrentCategoryProducts(products =>
      products.map(product =>
        product.id === productId ? { ...product, quantity: Math.max(0, newQuantity) } : product
      )
    );
  };

  const getTotalSelectedItems = () => {
    return currentCategoryProducts.reduce((total, product) => total + product.quantity, 0);
  };

  const getTotalAmount = () => {
    return currentCategoryProducts.reduce((total, product) => total + (product.price * product.quantity), 0);
  };

  const handleAddToCart = () => {
    const itemsToAdd = currentCategoryProducts.filter(product => product.quantity > 0);
    
    itemsToAdd.forEach(item => {
      dispatch(addToCart({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        quantity: item.quantity,
        restaurantId: 'instamart',
        restaurantName: 'Instamart',
        unit: item.unit
      }));
    });

    // Show success message
    alert(`${itemsToAdd.length} item(s) added to cart!`);
    
    // Reset and close modal
    setCurrentCategoryProducts([]);
    setShowProductModal(false);
    setSelectedProducts([]);
  };

  return (
    <div className="instamart-page">
      <style jsx="true">{`
        /* Instamart Container */
        .instamart-container {
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
          padding: 0 20px 40px;
          min-height: 100vh;
        }

        /* Professional Hero Section */
        .instamart-hero {
          background: linear-gradient(135deg, #6B46C1 0%, #805AD5 100%);
          border-radius: 16px;
          padding: 30px;
          margin: 20px 0 30px 0;
          color: white;
          box-shadow: 0 8px 25px rgba(107, 70, 193, 0.25);
          position: relative;
          overflow: hidden;
          min-height: 220px;
          display: flex;
          align-items: center;
        }

        .instamart-hero::before {
          content: '';
          position: absolute;
          top: 0;
          right: 0;
          width: 200px;
          height: 100%;
          background: rgba(255, 255, 255, 0.08);
          transform: skewX(-15deg);
        }

        .instamart-hero-content {
          flex: 1;
          max-width: 700px;
          text-align: left;
          z-index: 2;
          position: relative;
        }

        .hero-header {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 20px;
        }

        .hero-icon {
          width: 60px;
          height: 60px;
          background: rgba(255, 255, 255, 0.15);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          backdrop-filter: blur(10px);
          border: 2px solid rgba(255, 255, 255, 0.2);
          flex-shrink: 0;
        }

        .hero-icon img {
          width: 40px;
          height: 40px;
          object-fit: contain;
          filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
        }

        .hero-text h1 {
          font-size: 28px;
          font-weight: 700;
          margin: 0 0 8px 0;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
          line-height: 1.2;
        }

        .hero-text p {
          font-size: 15px;
          opacity: 0.9;
          margin: 0;
          line-height: 1.5;
          font-weight: 400;
        }

        .instamart-search-container {
          position: relative;
          max-width: 500px;
          margin: 20px 0;
        }

        .instamart-search-input {
          width: 100%;
          padding: 14px 20px 14px 50px;
          border: none;
          border-radius: 10px;
          font-size: 15px;
          background: rgba(255, 255, 255, 0.95);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          color: #333;
        }

        .instamart-search-input::placeholder {
          color: #666;
        }

        .instamart-search-input:focus {
          outline: none;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
          transform: translateY(-1px);
          background: white;
        }

        .instamart-features {
          display: flex;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
          font-size: 14px;
          margin-top: 15px;
        }

        .feature {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.1);
          padding: 8px 15px;
          border-radius: 20px;
          backdrop-filter: blur(5px);
        }

        .feature-icon {
          font-size: 16px;
        }

        /* Categories Grid */
        .instamart-categories-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 20px;
          margin-top: 20px;
        }

        .instamart-category-card {
          background: white;
          border-radius: 12px;
          padding: 20px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
          border: 1px solid #f0f0f0;
          display: flex;
          flex-direction: column;
          height: 100%;
          box-sizing: border-box;
        }

        .instamart-category-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
        }

        .category-header {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 15px;
          min-height: 50px;
        }

        .category-icon-container {
          width: 45px;
          height: 45px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .category-name {
          font-size: 18px;
          font-weight: 600;
          color: #333;
          margin: 0;
          flex: 1;
        }

        .category-items {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 20px;
          min-height: 50px;
          flex: 1;
        }

        .item-tag {
          background: #f8f9fa;
          padding: 5px 10px;
          border-radius: 15px;
          font-size: 12px;
          color: #555;
          border: 1px solid #e8e8e8;
          white-space: nowrap;
        }

        .shop-now-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 10px 20px;
          background: #6B46C1;
          color: white;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 13px;
          width: 100%;
          margin-top: auto;
        }

        .shop-now-btn:hover {
          background: #805AD5;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(107, 70, 193, 0.3);
        }

        /* Section Titles */
        .section-title {
          font-size: 24px;
          color: #333;
          margin: 40px 0 15px 0;
          font-weight: 700;
          text-align: center;
        }

        .section-subtitle {
          color: #666;
          font-size: 15px;
          margin-bottom: 25px;
          text-align: center;
        }

        /* Product Modal (keep existing) */
        .product-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.7);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
          padding: 20px;
        }

        .product-modal {
          background: white;
          border-radius: 16px;
          width: 100%;
          max-width: 800px;
          max-height: 90vh;
          overflow-y: auto;
          animation: slideIn 0.3s ease;
        }

        @keyframes slideIn {
          from { transform: translateY(50px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px;
          border-bottom: 1px solid #eee;
          position: sticky;
          top: 0;
          background: white;
          z-index: 10;
          border-radius: 16px 16px 0 0;
        }

        .modal-title {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .modal-title h2 {
          font-size: 20px;
          margin: 0;
          color: #333;
          font-weight: 600;
        }

        .close-modal {
          background: none;
          border: none;
          font-size: 20px;
          cursor: pointer;
          color: #666;
          padding: 5px;
          border-radius: 50%;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .close-modal:hover {
          background: #f5f5f5;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 15px;
          padding: 20px;
        }

        .product-card {
          background: white;
          border-radius: 10px;
          padding: 15px;
          border: 1px solid #f0f0f0;
          transition: all 0.3s ease;
        }

        .product-card.selected {
          border-color: #4CAF50;
          background: #f8fff8;
        }

        .product-image {
          width: 100%;
          height: 120px;
          object-fit: cover;
          border-radius: 8px;
          margin-bottom: 12px;
        }

        .product-name {
          font-size: 14px;
          font-weight: 600;
          color: #333;
          margin: 0 0 6px 0;
          line-height: 1.3;
        }

        .product-price {
          font-size: 16px;
          font-weight: 700;
          color: #6B46C1;
          margin: 0 0 4px 0;
        }

        .product-unit {
          font-size: 13px;
          color: #666;
          margin: 0 0 12px 0;
        }

        .quantity-control {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #f8f9fa;
          border-radius: 20px;
          padding: 6px;
        }

        .qty-btn {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          border: 1px solid #ddd;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 14px;
          color: #333;
          transition: all 0.2s ease;
        }

        .qty-btn:hover {
          background: #6B46C1;
          color: white;
          border-color: #6B46C1;
        }

        .qty-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .product-quantity {
          min-width: 35px;
          text-align: center;
          font-weight: 600;
          font-size: 14px;
        }

        /* Cart Summary */
        .cart-summary {
          position: sticky;
          bottom: 0;
          background: white;
          border-top: 2px solid #f0f0f0;
          padding: 15px 20px;
          border-radius: 0 0 16px 16px;
        }

        .summary-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .summary-header h3 {
          font-size: 16px;
          margin: 0;
          color: #333;
          font-weight: 600;
        }

        .item-count {
          background: #6B46C1;
          color: white;
          padding: 3px 10px;
          border-radius: 15px;
          font-size: 13px;
          font-weight: 600;
        }

        .total-amount {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
          padding: 12px 0;
          border-top: 1px dashed #eee;
          border-bottom: 1px dashed #eee;
        }

        .total-label {
          font-size: 15px;
          color: #666;
        }

        .total-value {
          font-size: 20px;
          font-weight: 700;
          color: #6B46C1;
        }

        .add-to-cart-btn {
          width: 100%;
          padding: 14px;
          background: #6B46C1;
          color: white;
          border: none;
          border-radius: 10px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .add-to-cart-btn:hover {
          background: #805AD5;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(107, 70, 193, 0.3);
        }

        .add-to-cart-btn:disabled {
          background: #ccc;
          cursor: not-allowed;
          transform: none;
          box-shadow: none;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .instamart-container {
            padding: 0 15px 30px;
          }
          
          .instamart-hero {
            padding: 25px 20px;
            margin: 15px 0;
            min-height: 200px;
          }
          
          .hero-text h1 {
            font-size: 24px;
          }
          
          .hero-text p {
            font-size: 14px;
          }
          
          .hero-icon {
            width: 50px;
            height: 50px;
          }
          
          .hero-icon img {
            width: 32px;
            height: 32px;
          }
          
          .instamart-categories-grid {
            grid-template-columns: 1fr;
            gap: 15px;
          }
          
          .instamart-category-card {
            padding: 18px;
          }
          
          .section-title {
            font-size: 22px;
            margin-top: 30px;
          }
          
          .product-modal {
            max-height: 85vh;
          }
          
          .products-grid {
            grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
            padding: 15px;
          }
          
          .modal-header {
            padding: 18px;
          }
          
          .modal-title h2 {
            font-size: 18px;
          }
        }

        @media (max-width: 480px) {
          .instamart-features {
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
          }
          
          .feature {
            width: 100%;
            justify-content: center;
          }
          
          .hero-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 15px;
          }
          
          .instamart-hero {
            min-height: auto;
          }
          
          .hero-text h1 {
            font-size: 22px;
          }
          
          .instamart-search-input {
            padding: 12px 20px 12px 45px;
            font-size: 14px;
          }
          
          .products-grid {
            grid-template-columns: 1fr;
          }
          
          .product-image {
            height: 100px;
          }
          
          .shop-now-btn {
            padding: 9px 18px;
            font-size: 12px;
          }
        }
      `}</style>
      
      <Header />
      
      <div className="instamart-container">
        <div className="back-home-container" style={{ padding: '10px 0' }}>
          <div className="back-home" onClick={() => navigate('/')}>
            <FiArrowLeft /> Back to Home
          </div>
        </div>

        {/* Professional Hero Section */}
        <div className="instamart-hero">
          <div className="instamart-hero-content">
            <div className="hero-header">
              <div className="hero-icon">
                <img 
                  src="https://image.made-in-china.com/202f0j00FjbEOSeKpVok/Europe-Trolly-Europe-Styel-Trolley-Shopping-Trolly-Shopping-Cart.webp" 
                  alt="Shopping Cart"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop&q=80";
                  }}
                />
              </div>
              <div className="hero-text">
                <h1>Shop groceries on Instamart</h1>
                <p>Get fresh groceries delivered to your doorstep in minutes</p>
              </div>
            </div>
            
            <div className="instamart-search-container">
              <FiSearch style={{ 
                position: 'absolute', 
                left: '18px', 
                top: '50%', 
                transform: 'translateY(-50%)', 
                color: '#666',
                fontSize: '16px',
                zIndex: '1'
              }} />
              <input
                type="text"
                placeholder="Search for groceries, categories..."
                className="instamart-search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="instamart-features">
              <div className="feature">
                <FiClock className="feature-icon" />
                <span>10-15 min delivery</span>
              </div>
              <div className="feature">
                <FiCheck className="feature-icon" />
                <span>Fresh quality guarantee</span>
              </div>
              <div className="feature">
                <FiTruck className="feature-icon" />
                <span>Free delivery</span>
              </div>
            </div>
          </div>
        </div>

        {/* Categories Grid */}
        <h2 className="section-title">Browse Categories</h2>
        <p className="section-subtitle">Click on any category to explore products</p>
        
        <div className="instamart-categories-grid">
          {filteredCategories.map((category) => (
            <div 
              key={category.id}
              id={`category-${category.id}`}
              className="instamart-category-card"
              onClick={() => handleCategoryClick(category)}
            >
              <div className="category-header">
                <div 
                  className="category-icon-container"
                  style={{ backgroundColor: `${category.color}15` }}
                >
                  <span style={{ color: category.color, fontSize: '20px' }}>
                    {category.icon}
                  </span>
                </div>
                <h3 className="category-name">{category.name}</h3>
              </div>
              
              <div className="category-items">
                {category.products.slice(0, 4).map((product, idx) => (
                  <span key={idx} className="item-tag">{product.name}</span>
                ))}
                {category.products.length > 4 && (
                  <span className="item-tag">+{category.products.length - 4} more</span>
                )}
              </div>
              
              <button 
                className="shop-now-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handleShopNow(category);
                }}
              >
                <FiShoppingCart />
                Shop Now
              </button>
            </div>
          ))}
        </div>

        {/* Product Selection Modal */}
        {showProductModal && selectedCategory && (
          <div className="product-modal-overlay" onClick={() => setShowProductModal(false)}>
            <div className="product-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <div className="modal-title">
                  <span style={{ fontSize: '22px', color: selectedCategory.color }}>
                    {selectedCategory.icon}
                  </span>
                  <h2>{selectedCategory.name}</h2>
                </div>
                <button className="close-modal" onClick={() => setShowProductModal(false)}>
                  <FiX />
                </button>
              </div>

              <div className="products-grid">
                {currentCategoryProducts.map((product) => (
                  <div 
                    key={product.id} 
                    className={`product-card ${product.quantity > 0 ? 'selected' : ''}`}
                  >
                    <img src={product.image} alt={product.name} className="product-image" />
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-price">₹{product.price}</p>
                    <p className="product-unit">per {product.unit}</p>
                    
                    <div className="quantity-control">
                      <button 
                        className="qty-btn"
                        onClick={() => updateProductQuantity(product.id, product.quantity - 1)}
                        disabled={product.quantity === 0}
                      >
                        <FiMinus />
                      </button>
                      <span className="product-quantity">
                        {product.quantity > 0 ? `${product.quantity} ${product.unit}` : 'Add'}
                      </span>
                      <button 
                        className="qty-btn"
                        onClick={() => updateProductQuantity(product.id, product.quantity + 1)}
                      >
                        <FiPlus />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-summary">
                <div className="summary-header">
                  <h3>Your Selection</h3>
                  <div className="item-count">{getTotalSelectedItems()} items</div>
                </div>
                
                <div className="total-amount">
                  <span className="total-label">Total Amount</span>
                  <span className="total-value">₹{getTotalAmount()}</span>
                </div>
                
                <button 
                  className="add-to-cart-btn"
                  onClick={handleAddToCart}
                  disabled={getTotalSelectedItems() === 0}
                >
                  <FiShoppingCart />
                  {getTotalSelectedItems() === 0 ? 'Add Items to Cart' : `Add ${getTotalSelectedItems()} Items to Cart`}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Instamart;