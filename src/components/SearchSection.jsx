import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaCalendarAlt, FaUser, FaMapMarkerAlt } from 'react-icons/fa';
import './SearchSection.css';

const SearchSection = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="search-section">
      <motion.div 
        className="search-container"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          Find Your Dream Hotel
        </motion.h2>
        
        <motion.div 
          className={`search-box ${isExpanded ? 'expanded' : ''}`}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          whileHover={{ scale: 1.02 }}
        >
          <div className="search-inputs">
            <motion.div 
              className="input-group"
              whileFocus={{ scale: 1.05 }}
            >
              <FaMapMarkerAlt className="input-icon" />
              <input 
                type="text" 
                placeholder="Where are you going?"
                onFocus={() => setIsExpanded(true)}
              />
            </motion.div>
            
            <AnimatePresence>
              {isExpanded && (
                <>
                  <motion.div 
                    className="input-group"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <FaCalendarAlt className="input-icon" />
                    <input type="date" placeholder="Check-in" />
                  </motion.div>
                  
                  <motion.div 
                    className="input-group"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    <FaCalendarAlt className="input-icon" />
                    <input type="date" placeholder="Check-out" />
                  </motion.div>
                  
                  <motion.div 
                    className="input-group"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3, delay: 0.2 }}
                  >
                    <FaUser className="input-icon" />
                    <select>
                      <option>1 Room, 2 Guests</option>
                      <option>1 Room, 1 Guest</option>
                      <option>2 Rooms, 4 Guests</option>
                    </select>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
          
          <motion.button 
            className="search-btn"
            whileHover={{ 
              scale: 1.1,
              rotate: [0, -5, 5, 0]
            }}
            whileTap={{ scale: 0.9 }}
          >
            <FaSearch />
            Search
          </motion.button>
        </motion.div>
        
        <motion.div 
          className="quick-filters"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          <motion.button 
            className="filter-btn"
            whileHover={{ scale: 1.1, backgroundColor: "#ff6b6b" }}
            whileTap={{ scale: 0.9 }}
          >
             Beach
          </motion.button>
          <motion.button 
            className="filter-btn"
            whileHover={{ scale: 1.1, backgroundColor: "#667eea" }}
            whileTap={{ scale: 0.9 }}
          >
             City
          </motion.button>
          <motion.button 
            className="filter-btn"
            whileHover={{ scale: 1.1, backgroundColor: "#4ecdc4" }}
            whileTap={{ scale: 0.9 }}
          >
             Mountain
          </motion.button>
          <motion.button 
            className="filter-btn"
            whileHover={{ scale: 1.1, backgroundColor: "#ffd166" }}
            whileTap={{ scale: 0.9 }}
          >
             Luxury
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default SearchSection;