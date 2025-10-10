import React, { useContext } from 'react'
import { FaShoppingCart } from "react-icons/fa";
import '../Header/Header.css'
import { useNavigate } from 'react-router-dom';
import { logout } from '../Functions/Logout';
import { Mycontext } from '../App';
import { getcartlength } from '../Functions/Getcarttotalprice';
export const Header = () => {
  const {
    avatar,
    setAvatar
  } = useContext(Mycontext)
  const navigate = useNavigate()
  return (
    <header className="header">
      {/* Logo */}
      <div className="logo">
        <h2>🍔FoodieApp</h2>
      </div>

      {/* Navigation Menu */}
      <nav className="nav-menu">
        <ul>
          <li onClick={() => navigate("/")}>Home</li>
          <li onClick={() => { navigate('/menu') }}>Menu</li>
          <li onClick={() => { navigate('/offers') }}>Offers</li>
          <li onClick={() => { navigate('/about') }}>About</li>
          <li onClick={() => { navigate('/contacts') }}>Contact</li>
        </ul>
      </nav>

      {/* Right Side Icons */}
      <div className="header-actions">
        {/* <div className="search">
          <input type="text" placeholder="Search for food..." />
        </div> */}
        <div className="cart">
          <FaShoppingCart size={28} color="#000000" onClick={() => { navigate('/cart') }} /> {/* black color */}
          <span className="cart-count" onClick={() => { navigate('/cart') }}>{getcartlength()}</span>
        </div>
        <div className="user-menu-container">
          <img
            src="https://img.freepik.com/free-vector/smiling-young-man-illustration_1308-174669.jpg?semt=ais_hybrid&w=740&q=80"
            alt="avatar"
            className="user-avatar"
            onClick={() => setAvatar(!avatar)}
          />

          {avatar && (
            <ul className="user-menu">
              {localStorage.getItem("token") ? (
                <li onClick={() => logout(navigate)}>Logout</li>
              ) : (
                <>
                  <li onClick={() => navigate("/signup")}>Signup</li>
                  <li onClick={() => navigate("/login")}>Login</li>
                </>
              )}
            </ul>
          )}
        </div>

      </div>
    </header>
  )
}
