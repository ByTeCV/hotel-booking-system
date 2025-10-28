import React from "react";
import { motion } from "framer-motion";
import {
  FaStar,
  FaWifi,
  FaSwimmingPool,
  FaParking,
  FaUtensils,
} from "react-icons/fa";
import "./HotelList.css";

const hotels = [
  {
    id: 1,
    name: "Luxury Beach Resort",
    location: "Bali, Indonesia",
    price: "12,000",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400",
    amenities: ["wifi", "pool", "parking", "restaurant"],
  },
  {
    id: 2,
    name: "Mountain View Hotel",
    location: "Swiss Alps",
    price: "16,000",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400",
    amenities: ["wifi", "parking", "restaurant"],
  },
  {
    id: 3,
    name: "City Central Suites",
    location: "New York, USA",
    price: "22,000",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400",
    amenities: ["wifi", "pool", "restaurant"],
  },
  {
    id: 4,
    name: "Desert Oasis Resort",
    location: "Dubai, UAE",
    price: "22,000",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400",
    amenities: ["wifi", "pool", "parking", "restaurant"],
  },
  {
    id: 5,
    name: "Riverside Boutique Hotel",
    location: "Paris, France",
    price: "18,000",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=400",
    amenities: ["wifi", "restaurant", "parking"],
  },
  {
    id: 6,
    name: "Tropical Paradise Resort",
    location: "Maldives",
    price: "35,000",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=400",
    amenities: ["wifi", "pool", "restaurant", "parking"],
  },
  {
    id: 7,
    name: "Historic Grand Hotel",
    location: "Venice, Italy",
    price: "28,000",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400",
    amenities: ["wifi", "restaurant", "parking"],
  },
  {
    id: 8,
    name: "Zen Garden Resort",
    location: "Kyoto, Japan",
    price: "25,000",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400",
    amenities: ["wifi", "pool", "restaurant", "parking"],
  },
  {
    id: 9,
    name: "Northern Lights Lodge",
    location: "Reykjavik, Iceland",
    price: "32,000",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400",
    amenities: ["wifi", "restaurant", "parking"],
  },
  {
    id: 10,
    name: "Cliffside Resort & Spa",
    location: "Amalfi Coast, Italy",
    price: "42,000",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=400",
    amenities: ["wifi", "pool", "restaurant", "parking"],
  },
  {
    id: 11,
    name: "Safari Lodge Experience",
    location: "Serengeti, Tanzania",
    price: "45,000",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1551918120-9739cb430c6d?w=400",
    amenities: ["wifi", "pool", "restaurant"],
  },
];

const HotelList = ({ onBookNow }) => {
  const getAmenityIcon = (amenity) => {
    switch (amenity) {
      case "wifi":
        return <FaWifi />;
      case "pool":
        return <FaSwimmingPool />;
      case "parking":
        return <FaParking />;
      case "restaurant":
        return <FaUtensils />;
      default:
        return null;
    }
  };

  return (
    <section className="hotel-list" id="hotels">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Featured Hotels
        </motion.h2>

        <motion.div
          className="hotels-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {hotels.map((hotel, index) => (
            <motion.div
              key={hotel.id}
              className="hotel-card"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{
                y: -10,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.2)",
              }}
            >
              <motion.div
                className="hotel-image"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                <img src={hotel.image} alt={hotel.name} />
                <motion.div
                  className="rating"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                >
                  <FaStar className="star-icon" />
                  <span>{hotel.rating}</span>
                </motion.div>
              </motion.div>

              <div className="hotel-info">
                <h3 className="hotel-name">{hotel.name}</h3>
                <p className="hotel-location">{hotel.location}</p>

                <div className="amenities">
                  {hotel.amenities.map((amenity, idx) => (
                    <motion.span
                      key={idx}
                      className="amenity"
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      transition={{ duration: 0.3 }}
                    >
                      {getAmenityIcon(amenity)}
                    </motion.span>
                  ))}
                </div>

                <div className="hotel-footer">
                  <motion.div
                    className="price"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                  >
                    <span className="price-amount">₹{hotel.price}</span>
                    <span className="price-period">/night</span>
                  </motion.div>

                  <motion.button
                  
                    className="book-btn"
                    onClick={() => onBookNow(hotel)}
                    whileHover={{
                      scale: 1.05,
                      backgroundColor: "#ff6b6b",
                    }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                  >
                    Book Now
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HotelList;
