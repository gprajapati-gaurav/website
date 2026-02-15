import React from 'react'
import "./CuratedCollection.css"

const CuratedCollection = () => {
  return (
    <div>
      <section className="collection">

      {/* Heading */}
      <p className="collection-tag">DISCOVER</p>
      <h2 className="collection-title">Our Curated Collection</h2>
      <p className="collection-subtitle">
        Filter through 500+ handpicked properties to find your perfect retreat
      </p>

      {/* Search */}
      <div className="search-box">
        <input type="text" placeholder="Search by name" />
        <span>🔍</span>
      </div>

      {/* Filters */}
      <div className="filters">
        <select>
          <option>All Countries</option>
          <option>India</option>
          <option>America</option>
          <option>China</option>
          <option>Usa</option>
          <option>Brazil</option>
        </select>
        <select>
          <option>All Destinations</option>
          </select>
        <select><option>All Types</option></select>
        <select><option>All Grades</option></select>
      </div>

      {/* Card */}
      <div className="collection-card">
        <div className="card-image">
          <span className="badge">Ultra Luxury</span>
          <span className="heart">♡</span>
          <img src="/photo-1602002418679-43121356bf41 (1).avif" alt="" />
        </div>

        <div className="card-content">
          <p className="location">📍 MALDIVES</p>
          <h3>Soneva Fushi</h3>

          <p className="rating">★★★★★ <span>5-Star Luxury</span></p>

          <p className="desc">
            A barefoot luxury haven nestled in a UNESCO Biosphere Reserve, where
            pristine beaches meet jungle wilderness.
          </p>

          <div className="tags">
            <span>Private Beach Villas</span>
            <span>Star Gazing</span>
            <span>Organic Gardens</span>
            <span>Award-Winning Spa</span>
          </div>

          <p className="exclusive">✓ EXCLUSIVE MEMBER BENEFIT</p>
        </div>
      </div>

    </section>
    </div>
  )
}

export default CuratedCollection