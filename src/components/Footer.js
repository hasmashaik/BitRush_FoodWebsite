import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FiFacebook, 
  FiTwitter, 
  FiInstagram, 
  FiLinkedin, 
  FiYoutube,
  FiMail,
  FiPhone,
  FiMapPin
} from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const cities = [
    "Bangalore", "Gurgaon", "Hyderabad", "Delhi", "Mumbai", 
    "Pune", "Kolkata", "Chennai", "Ahmedabad", "Chandigarh", "Jaipur"
  ];

  // Social media links
  const socialLinks = {
    facebook: "https://www.facebook.com/",
    twitter: "https://twitter.com/",
    instagram: "https://www.instagram.com/",
    linkedin: "https://www.linkedin.com/company/",
    youtube: "https://www.youtube.com/"
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Company Info */}
        <div className="footer-section">
          <div className="footer-logo">Swiggy Clone</div>
          <p>© {currentYear} Swiggy Clone. All rights reserved.</p>
          <div className="social-icons">
            <a 
              href={socialLinks.facebook} 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-icon-link"
            >
              <FiFacebook className="social-icon" />
            </a>
            <a 
              href={socialLinks.twitter} 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-icon-link"
            >
              <FiTwitter className="social-icon" />
            </a>
            <a 
              href={socialLinks.instagram} 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-icon-link"
            >
              <FiInstagram className="social-icon" />
            </a>
            <a 
              href={socialLinks.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-icon-link"
            >
              <FiLinkedin className="social-icon" />
            </a>
            <a 
              href={socialLinks.youtube} 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-icon-link"
            >
              <FiYoutube className="social-icon" />
            </a>
          </div>
        </div>

        {/* Cities */}
        <div className="footer-section">
          <h4>Cities with food delivery</h4>
          <div className="cities-list">
            {cities.map((city, index) => (
              <Link 
                key={index} 
                to={`/restaurants?city=${city.toLowerCase()}`}
                className="city-link"
                style={{
                  background: 'transparent',
                  boxShadow: 'none',
                  border: 'none',
                  padding: '4px 0',
                  display: 'block'
                }}
              >
                Order food online in {city}
              </Link>
            ))}
          </div>
        </div>

        {/* Company Links */}
        <div className="footer-section">
          <h4>About Us</h4>
          <Link to="/careers">Careers</Link>
          <Link to="/team">Team</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contact">Contact</Link>
          
          <h4 style={{ marginTop: '20px' }}>Restaurants</h4>
          <Link to="/instamart">Instamart</Link>
          <Link to="/dineout">Dineout</Link>
          <Link to="/offers">Offers</Link>
          <Link to="/help">Help Center</Link>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h4>Contact Us</h4>
          <div className="contact-info">
            <div className="contact-item">
              <FiMail size={16} />
              <span>support@biterush.com</span>
            </div>
            <div className="contact-item">
              <FiPhone size={16} />
              <span>+91 777777777</span>
            </div>
            <div className="contact-item">
              <FiMapPin size={16} />
              <span>Nellore, AndhraPradesh</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        Made with <span className="heart-icon">❤️</span> for food lovers everywhere
      </div>
    </footer>
  );
};

export default Footer;