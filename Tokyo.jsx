
import React from "react";
import "./Tokyo.css"

function Tokyo() {
  return (
    <div className="luxury-card">

      {/* LEFT IMAGE */}
      <div className="luxury-image">
        <img
          src="/images (1).jpg"
          alt="Aman Tokyo"
        />
        <span className="tag">Ultra Luxury</span>
      </div>

      {/* RIGHT CONTENT */}
      <div className="luxury-content">
        <p className="location">📍 TOKYO, JAPAN</p>

        <h2>Aman Tokyo</h2>

        <p className="rating">★★★★★ <span>5-Star Luxury</span></p>

        <p className="desc">
          An urban sanctuary rising above Tokyo's skyline, blending
          traditional Japanese aesthetics with contemporary luxury.
        </p>

        <div className="features">
          <span>Panoramic City Views</span>
          <span>Traditional Spa</span>
          <span>Private Dining</span>
          <span>Cultural Experiences</span>
        </div>

        <div className="benefit">
          <div className="benefit-title">
            ✓ EXCLUSIVE MEMBER BENEFIT
          </div>
          <p>Exclusive access to private tea ceremony & cultural tour</p>
        </div>

        <div className="divider"></div>

        <div className="price-row">
          <div>
            <p className="from">FROM</p>
            <h3>$1,900/night</h3>
          </div>

          <button className="view-btn">
            View Details →
          </button>
        </div>
      </div>

    </div>
  );
}

export default Tokyo;
