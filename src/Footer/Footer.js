import React from 'react'
import '../Footer/Footer.css'
import { useNavigate } from 'react-router-dom'
export const Footer = () => {
  const navigate = useNavigate()
  return (
    <footer className="footer">
      <div className="footer-about">
        <h3>About FoodieApp</h3>
        <p>Delicious meals delivered fast to your doorstep. Explore pizzas, burgers, sandwiches, desserts & beverages from top restaurants.</p>
      </div>

      <div className="footer-links">
        <h3>Quick Links</h3>
        <ul>
          <li onClick={() => navigate("/")}>Home</li>
          <li onClick={() => { navigate('/menu') }}>Menu</li>
          <li onClick={() => { navigate('/offers') }}>Offers</li>
          <li onClick={() => { navigate('/about') }}>About us</li>
          <li onClick={() => { navigate('/contacts') }}>Contact</li>
        </ul>
      </div>

      <div className="footer-contact">
        <h3>Contact Us</h3>
        <p>📍 123 Foodie Street, City, Country</p>
        <p>📞 +91 9876543210</p>
        <p>✉ support@foodieapp.com</p>
      </div>

      <div className="footer-social">
        <h3>Follow Us</h3>
        <p>Facebook | Instagram | Twitter | LinkedIn</p>
      </div>

      <div className="footer-bottom">
        <p>© 2025 FoodieApp. All rights reserved.</p>
      </div>
    </footer>

  )
}
