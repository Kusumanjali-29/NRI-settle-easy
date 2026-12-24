import React from "react";
import "../styles/Housing.css";

function Housing() {
  return (
    <div className="housing-page">

      <section className="housing-hero">
        <h1>Find Your Home in India</h1>
        <p>
          Discover comfortable homes and apartments
          for your return to India.
        </p>

        <div className="housing-search">
          <input
            type="text"
            placeholder="Enter city or location"
          />
          <button>Search Homes</button>
        </div>
      </section>

      <section className="housing-content">
        <h2>Explore Housing Options</h2>
        <p>Find a place that feels like home.</p>

        <div className="housing-filters">
          <select defaultValue="">
            <option value="" disabled>Property Type</option>
            <option>Apartment</option>
            <option>Independent House</option>
            <option>Villa</option>
          </select>

          <select defaultValue="">
            <option value="" disabled>Budget</option>
            <option>Below ₹15,000</option>
            <option>₹15,000 - ₹30,000</option>
            <option>Above ₹30,000</option>
          </select>
        </div>

        <div className="property-grid">
          <div className="property-card">
            <div className="property-image">🏠</div>
            <h3>Modern 2 BHK Apartment</h3>
            <p>Pune, Maharashtra</p>
            <h3>₹20,000 / month</h3>
            <p>2 Bedrooms | 2 Bathrooms</p>
            <button>View Details</button>
          </div>

          <div className="property-card">
            <div className="property-image">🏡</div>
            <h3>Family Independent House</h3>
            <p>Bengaluru, Karnataka</p>
            <h3>₹28,000 / month</h3>
            <p>3 Bedrooms | 2 Bathrooms</p>
            <button>View Details</button>
          </div>

          <div className="property-card">
            <div className="property-image">🏢</div>
            <h3>Premium City Apartment</h3>
            <p>Mumbai, Maharashtra</p>
            <h3>₹35,000 / month</h3>
            <p>2 Bedrooms | 2 Bathrooms</p>
            <button>View Details</button>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Housing;