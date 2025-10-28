import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaHotel, FaUser, FaSearch, FaSignOutAlt } from 'react-icons/fa';
import './Header.css';

const Header = ({ user, onLogin, onLogout }) => {
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleUserClick = () => {
    if (user) {
      onLogout();
    } else {
      setShowAuthModal(true);
    }
  };

  return (
    <>
      <motion.header 
        className="header"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
      >
        <div className="header-container">
          <motion.div 
            className="logo"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaHotel className="logo-icon" />
            <span>LuxStay</span>
          </motion.div>
          
          <nav className="nav">
            <motion.a 
              href="#home" 
              whileHover={{ scale: 1.1, color: "#ff6b6b" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Home
            </motion.a>
            <motion.a 
              href="#hotels"
              whileHover={{ scale: 1.1, color: "#ff6b6b" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Hotels
            </motion.a>
            <motion.a 
              href="#about"
              whileHover={{ scale: 1.1, color: "#ff6b6b" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              About
            </motion.a>
            <motion.a 
              href="#contact"
              whileHover={{ scale: 1.1, color: "#ff6b6b" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Contact
            </motion.a>
          </nav>
          
          <div className="header-actions">
            <motion.button 
              className="icon-btn"
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaSearch />
            </motion.button>
            <motion.button 
              className="icon-btn user-btn"
              whileHover={{ scale: 1.1, rotate: -15 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleUserClick}
            >
              {user ? (
                <div className="user-avatar">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              ) : (
                <FaUser />
              )}
            </motion.button>
            
            {user && (
              <motion.div 
                className="user-menu"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <span>Welcome, {user.name}!</span>
                <button onClick={onLogout} className="logout-btn">
                  <FaSignOutAlt />
                  Logout
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </motion.header>

      <AuthModal 
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onLogin={onLogin}
      />
    </>
  );
};

// Auth Modal Component
const AuthModal = ({ isOpen, onClose, onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      // Login logic
      onLogin({ name: 'User', email: formData.email });
    } else {
      // Register logic
      if (formData.password === formData.confirmPassword) {
        onLogin({ name: formData.name, email: formData.email });
      }
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <motion.div 
      className="auth-modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div 
        className="auth-modal-content"
        initial={{ scale: 0.8, opacity: 0, y: 100 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: 100 }}
        transition={{ type: "spring", damping: 25 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="auth-modal-header">
          <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          <motion.button 
            className="close-btn"
            onClick={onClose}
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
          >
            &times;
          </motion.button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.3 }}
            >
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required={!isLogin}
                  placeholder="Enter your full name"
                />
              </div>
            </motion.div>
          )}

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              required
              placeholder="Enter your password"
            />
          </div>

          {!isLogin && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <div className="form-group">
                <label>Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  required={!isLogin}
                  placeholder="Confirm your password"
                />
              </div>
            </motion.div>
          )}

          <motion.button
            type="submit"
            className="auth-submit-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {isLogin ? 'Sign In' : 'Create Account'}
          </motion.button>
        </form>

        <div className="auth-switch">
          <p>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <motion.span
              className="switch-link"
              onClick={() => setIsLogin(!isLogin)}
              whileHover={{ scale: 1.05, color: "#ff6b6b" }}
            >
              {isLogin ? 'Sign Up' : 'Sign In'}
            </motion.span>
          </p>
        </div>

        <div className="auth-divider">
          <span>or continue with</span>
        </div>

        <div className="social-auth">
          <motion.button
            className="social-btn google-btn"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Google
          </motion.button>
          
          <motion.button
            className="social-btn facebook-btn"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#1877F2">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
            Facebook
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Header;