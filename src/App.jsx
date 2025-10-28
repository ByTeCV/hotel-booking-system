import React, { useState } from 'react';
import { HashRouter as Router } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import SearchSection from './components/SearchSection';
import HotelList from './components/HotelList';
import BookingModal from './components/BookingModal';
import Footer from './components/Footer';

function App() {
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [user, setUser] = useState(null);

  const handleBookNow = (hotel) => {
    if (!user) {
      alert('Please login to book a hotel!');
      return;
    }
    setSelectedHotel(hotel);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedHotel(null);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    console.log('User logged in:', userData);
  };

  const handleLogout = () => {
    setUser(null);
    console.log('User logged out');
  };

  return (
    <Router>
      <div className="App">
        <Header 
          user={user} 
          onLogin={handleLogin} 
          onLogout={handleLogout} 
        />
        <Hero />
        <SearchSection />
        <HotelList onBookNow={handleBookNow} />
        <Footer />
        
        <BookingModal 
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          hotel={selectedHotel}
          user={user}
        />
      </div>
    </Router>
  );
}

export default App;