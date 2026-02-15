import React from 'react'
import "./BenefitSection.css"

const BenefitSection = () => {
  return (
    <div>
       <section className="benefits">
      <p className="benefits-tag">WHY BOOK WITH US</p>

      <h2 className="benefits-title">Exclusive Member Benefits</h2>

      <p className="benefits-subtitle">
        Every booking includes privileges that elevate your experience beyond the
        ordinary.
      </p>

      <div className="benefits-cards">
        <div className="benefit-card">
          <div className="benefit-icon">◆</div>
          <h3>Exclusive Rates</h3>
          <p>
            Access to preferential rates not available elsewhere, with added
            value on every booking.
          </p>
        </div>

        <div className="benefit-card">
          <div className="benefit-icon">♛</div>
          <h3>VIP Treatment</h3>
          <p>
            Priority reservations, room upgrades when available, and personalized
            welcome amenities.
          </p>
        </div>

        <div className="benefit-card">
          <div className="benefit-icon">✦</div>
          <h3>Bespoke Experiences</h3>
          <p>
            Curated experiences tailored to your preferences, from private tours
            to exclusive dining.
          </p>
        </div>

        <div className="benefit-card">
          <div className="benefit-icon">☎</div>
          <h3>24/7 Concierge</h3>
          <p>
            Your dedicated concierge available around the clock, ensuring every
            detail is perfect.
          </p>
        </div>
      </div>
    </section>
    </div>
  )
}

export default BenefitSection