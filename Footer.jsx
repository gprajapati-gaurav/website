import React from 'react'
import "./Footer.css"

const Footer = () => {
  return (
    <div>

     <section className="journal-section">
        <div className="journal-header">
          <div>
            <h5>JOURNAL</h5>
            <h2>Travel Insights</h2>
          </div>
          <a href="#">View All Articles →</a>
        </div>

        <div className="blog-grid">
          <div className="blog-card">
            <img src="/5d425460.avif" alt="" />
            <p className="category">TRAVEL PHILOSOPHY • 15 July 2025</p>
            <h3>The Art of Slow Travel: Why Less is More</h3>
            <p>Discover how embracing a slower pace transforms your journey into an unforgettable experience.</p>
          </div>

          <div className="blog-card">
            <img src="/umbrella-chair-around-swimming-pool_1203-2410.avif" alt="" />
            <p className="category">HOTEL GUIDE • 8 July 2025</p>
            <h3>Hidden Gems: Boutique Hotels Off the Beaten Path</h3>
            <p>Our curators reveal their favorite secret retreats around the world.</p>
          </div>

          <div className="blog-card">
            <img src="/pexels-photo-122244.webp" alt="" />
            <p className="category">SUSTAINABILITY • 1 July 2025</p>
            <h3>The Future of Luxury: Sustainable Sophistication</h3>
            <p>How the world’s finest hotels are leading the way in eco-conscious luxury.</p>
          </div>
        </div>
  <div className="images">
    <img src="/travel-stamp_23-2151227530.avif" alt="" height="100px"/>
    <img src="/Screenshot_2026-02-12_102608-removebg-preview.png" alt="" height="120px" />
    <img src="/vintage-robert-johnson-handyman-logo_742173-1573.avif" alt="" height="100px" />

     <img src="/travel-stamp_23-2151227530.avif" alt="" height="100px"/>
    <img src="/Screenshot_2026-02-12_102608-removebg-preview.png" alt="" height="120px" />
    <img src="/vintage-robert-johnson-handyman-logo_742173-1573.avif" alt="" height="100px" />

     <img src="/travel-stamp_23-2151227530.avif" alt="" height="100px"/>
    <img src="/Screenshot_2026-02-12_102608-removebg-preview.png" alt="" height="120px" />
   
  </div>

       
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <h4>ELITE GLOBAL</h4>
            <p>Crafting extraordinary journeys for discerning travelers since 2005.</p>
          </div>

          <div>
            <h5>DESTINATIONS</h5>
            <p>South Africa</p>
            <p>Tanzania</p>
            <p>Kenya</p>
            <p>Morocco</p>
          </div>

          <div>
            <h5>EXPERIENCES</h5>
            <p>Safari & Wildlife</p>
            <p>Wine & Culinary</p>
            <p>Adventure</p>
            <p>Honeymoon</p>
          </div>

          <div>
            <h5>CONTACT</h5>
            <p>+44 (0) 20 1234 5678</p>
            <p>info@elite.com</p>
          </div>
        </div>

        <h2 className="touch">GET IN TOUCH NOW</h2>

        <div className="footer-bottom">
          <p>Privacy Policy</p>
          <p>Terms of Service</p>
          <p>Cookie Policy</p>
        </div>
      </footer>




    </div>
  )
}

export default Footer