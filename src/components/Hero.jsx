import React from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaMapMarkerAlt, FaWifi, FaSwimmingPool } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-background">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            Find Your Perfect
            <motion.span 
              className="highlight"
              animate={{ 
                color: ['#ff6b6b', '#667eea', '#4ecdc4', '#ff6b6b']
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity,
                repeatType: "reverse"
              }}
            >
              Stay
            </motion.span>
          </motion.h1>
          
          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            Discover luxury hotels and resorts with world-class amenities 
            for an unforgettable experience
          </motion.p>
          
          <motion.div 
            className="hero-features"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <motion.div 
              className="feature"
              whileHover={{ scale: 1.1, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <FaStar className="feature-icon" />
              <span>5-Star Rating</span>
            </motion.div>
            <motion.div 
              className="feature"
              whileHover={{ scale: 1.1, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <FaMapMarkerAlt className="feature-icon" />
              <span>Prime Locations</span>
            </motion.div>
            <motion.div 
              className="feature"
              whileHover={{ scale: 1.1, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <FaWifi className="feature-icon" />
              <span>Free WiFi</span>
            </motion.div>
            <motion.div 
              className="feature"
              whileHover={{ scale: 1.1, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <FaSwimmingPool className="feature-icon" />
              <span>Swimming Pool</span>
            </motion.div>
          </motion.div>
          
          <motion.button 
            className="cta-button"
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 10px 30px rgba(255, 107, 107, 0.4)"
            }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            Explore Hotels
          </motion.button>
        </motion.div>
        
        <motion.div 
          className="hero-image"
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div className="floating-card card-1">
            <div className="card-content">
              <span>4.8 Rating</span>
            </div>
          </div>
          <div className="floating-card card-2">
            <div className="card-content">
              <span>Best Service</span>
            </div>
          </div>
          <div className="floating-card card-3">
            <div className="card-content">
              <span>50+ Locations</span>
            </div>
          </div>
          <div className="floating-card card-4">
            <div className="card-content">
              <span>Best Prices</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;