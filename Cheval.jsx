import React from 'react'
import "./Cheval.css"

const Cheval = () => {
  return (
    <div>
      <section class="resort-section">
  <div class="resort-card">

    {/* <!-- Left Content --> */}
    <div class="resort-content">

      <p class="location">📍 ST. BARTHELEMY</p>
      <h2>Cheval Blanc St-Barth</h2>

      <div class="rating">
        ⭐⭐⭐⭐⭐ <span>5-Star Luxury</span>
      </div>

      <p class="desc">
        An intimate sanctuary on the pristine shores of St. Barth,
        where French sophistication meets Caribbean charm.
      </p>

      <div class="tags">
        <span>Ocean View Suites</span>
        <span>Guerlain Spa</span>
        <span>Private Yacht</span>
        <span>Michelin Dining</span>
      </div>

      <div class="exclusive-box">
        <strong>✓ EXCLUSIVE MEMBER BENEFIT</strong>
        <p>Room upgrade & exclusive beach cabana access</p>
      </div>

      <div class="bottom">
        <div class="price">
          <p>FROM</p>
          <h3>$3,200<span>/night</span></h3>
        </div>

        <button class="btn">View Details →</button>
      </div>

    </div>

    {/* <!-- Right Image --> */}
    <div class="resort-image">
      {/* <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" alt="Resort"> */}
      <img src="/9-st-barth-st-jean-pearl-beach-hotel-st-barths.jpeg" alt="" />
      <span class="badge">Ultra Luxury</span>
      <span class="heart">♡</span>
    </div>

  </div>
</section>

    </div>
  )
}

export default Cheval