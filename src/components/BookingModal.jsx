import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaCalendarAlt, FaUser, FaCreditCard, FaStar } from 'react-icons/fa';
import './BookingModal.css';

const BookingModal = ({ isOpen, onClose, hotel, user }) => {
  const [currentStep, setCurrentStep] = useState(1);

  if (!hotel) return null;

  const steps = [
    { number: 1, title: 'Details', icon: FaUser },
    { number: 2, title: 'Payment', icon: FaCreditCard },
    { number: 3, title: 'Confirm', icon: FaCalendarAlt }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div 
            className="modal-content"
            initial={{ scale: 0.8, opacity: 0, y: 100 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 100 }}
            transition={{ type: "spring", damping: 25 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="modal-header">
              <h2>Book Your Stay</h2>
              <motion.button 
                className="close-btn"
                onClick={onClose}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaTimes />
              </motion.button>
            </div>

            {/* User Info */}
            {user && (
              <motion.div 
                className="user-info-banner"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="user-avatar-small">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="user-name">Booking for: {user.name}</div>
                  <div className="user-email">{user.email}</div>
                </div>
              </motion.div>
            )}

            {/* Hotel Info */}
            <motion.div 
              className="hotel-summary"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <img src={hotel.image} alt={hotel.name} />
              <div className="hotel-details">
                <h3>{hotel.name}</h3>
                <p>{hotel.location}</p>
                <div className="rating">
                  <FaStar className="star" />
                  <span>{hotel.rating}</span>
                </div>
                <div className="price">${hotel.price} / night</div>
              </div>
            </motion.div>

            {/* Progress Steps */}
            <div className="progress-steps">
              {steps.map((step, index) => (
                <motion.div 
                  key={step.number}
                  className={`step ${currentStep >= step.number ? 'active' : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <div className="step-circle">
                    <step.icon />
                  </div>
                  <span className="step-title">{step.title}</span>
                  {index < steps.length - 1 && <div className="step-connector"></div>}
                </motion.div>
              ))}
            </div>

            {/* Form Content */}
            <motion.div 
              className="form-content"
              key={currentStep}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              {currentStep === 1 && (
                <div className="form-step">
                  <h3>Personal Information</h3>
                  <div className="form-grid">
                    <input 
                      type="text" 
                      placeholder="First Name" 
                      defaultValue={user?.name.split(' ')[0] || ''}
                    />
                    <input 
                      type="text" 
                      placeholder="Last Name" 
                      defaultValue={user?.name.split(' ')[1] || ''}
                    />
                    <input 
                      type="email" 
                      placeholder="Email Address" 
                      defaultValue={user?.email || ''}
                    />
                    <input type="tel" placeholder="Phone Number" />
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="form-step">
                  <h3>Payment Details</h3>
                  <div className="form-grid">
                    <input type="text" placeholder="Card Number" />
                    <input type="text" placeholder="Card Holder Name" />
                    <input type="text" placeholder="Expiry Date" />
                    <input type="text" placeholder="CVV" />
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="form-step">
                  <h3>Confirm Booking</h3>
                  <motion.div 
                    className="confirmation"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.2 }}
                  >
                    <motion.div 
                      className="success-icon"
                      animate={{ 
                        scale: [1, 1.2, 1],
                        rotate: [0, 360, 0]
                      }}
                      transition={{ duration: 1 }}
                    >
                      ✅
                    </motion.div>
                    <h4>Ready to Confirm?</h4>
                    <p>Your booking at {hotel.name} is ready to be confirmed.</p>
                    {user && (
                      <p className="user-confirmation">
                        This booking will be associated with {user.email}
                      </p>
                    )}
                  </motion.div>
                </div>
              )}
            </motion.div>

            {/* Navigation Buttons */}
            <div className="modal-actions">
              {currentStep > 1 && (
                <motion.button 
                  className="btn-secondary"
                  onClick={() => setCurrentStep(currentStep - 1)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Previous
                </motion.button>
              )}
              
              {currentStep < steps.length ? (
                <motion.button 
                  className="btn-primary"
                  onClick={() => setCurrentStep(currentStep + 1)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Next
                </motion.button>
              ) : (
                <motion.button 
                  className="btn-success"
                  onClick={onClose}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Confirm Booking
                </motion.button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;