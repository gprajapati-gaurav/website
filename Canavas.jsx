import React from "react";
import "./Canavas.css"

function Canavas() {
  return (
    <div className="luxury-card">

      <div className="luxury-image">
       <img src="/santorini_dest_132953783.jpeg" alt=""   height="500px"/>
        <span className="tag">Luxury</span>
      </div>

      <div className="luxury-content">
        <p className="location">📍 SANTORINI, GREECE</p>

        <h2>Canaves Oia Epitome</h2>

        <p className="rating">★★★★★ 5-Star Luxury</p>

        <p className="desc">
          Perched on the caldera cliffs, this architectural masterpiece offers
          breathtaking Aegean vistas and timeless Greek elegance.
        </p>

        <div className="features">
          <span>Infinity Pool Suites</span>
          <span>Wine Cellar Tours</span>
          <span>Helicopter Transfers</span>
          <span>Sunset Terraces</span>
        </div>

        <div className="benefit">
          <strong>✓ EXCLUSIVE MEMBER BENEFIT</strong>
          <p>Private caldera yacht tour with champagne dinner</p>
        </div>

        <div className="price-row">
          <div>
            <p className="from">FROM</p>
            <h3>$1,800/night</h3>
          </div>

          <button className="view-btn">
            View Details →
          </button>
        </div>
      </div>

    </div>
  );
}

export default Canavas;
