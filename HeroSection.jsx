import React from 'react'
import "./HeroSection.css";
const HeroSection = () => {
  return (
    <div className="hero">
      <nav className="navbar">
        <div className="logo">
          <img src="/images-removebg-preview.png" alt="" height="100px" />
        </div>

        <ul className="menu">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-search" viewBox="0 0 16 16">
  <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
</svg>
          <li>ABOUT</li>
          <li>SERVICES</li>
          <li>DESTINATIONS</li>
          <li>EXPERIENCES</li>
          <li>ACCOMMODATION</li>
          <li>CONTACT</li>
          <div className="li">
          <li><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-list" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"/>
</svg></li>
</div>
        </ul>
        <div className="svg">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" class="bi bi-person" viewBox="0 0 16 16">
  <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"/>
</svg>
        <button className="enquire-btn">Enquire Now</button>
        </div>
      </nav>

      <div className="hero-content">
        <h1>
          The World's Finest <br />
          <span>Accommodations</span>
        </h1>

        <p>
          Access to 500+ hand-selected properties worldwide, each offering
          exclusive privileges reserved for our distinguished members.
        </p>

        <div className="buttons">
          <button className="primary-btn">Explore Collection</button>
          <button className="secondary-btn">Speak to a Curator</button>
        </div>
      </div>

      <div className="stats">
        <div>
          <h2>500+</h2>
          <p>CURATED HOTELS</p>
        </div>
        <div>
          <h2>85+</h2>
          <p>COUNTRIES</p>
        </div>
        <div>
          <h2>15+</h2>
          <p>YEARS EXPERIENCE</p>
        </div>
        <div>
          <h2>24/7</h2>
          <p>CONCIERGE SUPPORT</p>
        </div>
      </div>
    </div>
  )
}

export default HeroSection