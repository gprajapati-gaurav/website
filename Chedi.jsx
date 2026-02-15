
import React from "react";
import "./Chedi.css";

function Chedi() {
  return (
    <div className="luxury-card reverse">

      {/* LEFT CONTENT */}
      <div className="luxury-content">
        <p className="location">📍 SWISS ALPS</p>

        <h2>The Chedi Andermatt</h2>

        <p className="rating">★★★★★ <span>5-Star Luxury</span></p>

        <p className="desc">
          A sophisticated Alpine retreat combining Asian-inspired design
          with Swiss mountain grandeur and world-class skiing.
        </p>

        <div className="features">
          <span>Ski-In/Ski-Out</span>
          <span>35m Indoor Pool</span>
          <span>Japanese Restaurant</span>
          <span>Private Chalets</span>
        </div>

        <div className="benefit">
          <div className="benefit-title">
            ✓ EXCLUSIVE MEMBER BENEFIT
          </div>
          <p>Private ski guide & après-ski spa experience</p>
        </div>

        <div className="divider"></div>

        <div className="price-row">
          <div>
            <p className="from">FROM</p>
            <h3>$1,500/night</h3>
          </div>

          <button className="view-btn">
            View Details →
          </button>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="luxury-image">
        <img
          src="/images.jpg"
          alt="Swiss Alps Hotel"
        />
        <span className="tag">Ultra Luxury</span>
      </div>

    </div>
  );
}

export default Chedi ;
