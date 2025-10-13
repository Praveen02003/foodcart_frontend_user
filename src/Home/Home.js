import React, { useEffect } from 'react'
import '../Home/Home.css'
import categoriessection from '../Json/images.json'
import { useNavigate } from 'react-router-dom'
import { restrictuser } from '../Functions/Restrictuser'
import { loader } from '../Loader/Loader'
export const Home = () => {
  const navigate=useNavigate()

  // useEffect(()=>{
  //   restrictuser(navigate)
  // },[])
  return (
    <div>
      <div className="home-page">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-text">
            <h1>Delicious Food, Delivered To You</h1>
            <p>
              Craving something tasty? Order your favorite meals from top-rated
              restaurants near you. Fast delivery, easy payment, and delightful
              flavors — all in one app.
            </p>
            <button className="order-btn">Order Now</button>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1735190093631-d66ecd1bc433?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Delicious food delivery" />
          </div>
        </section>

        {/* Categories Section */}
        <section className="categories">
          <h2>Popular Categories</h2>
          <hr className="category-divider" />
          <p className="category-subtitle">Explore our top food categories and find your favorite dishes!</p>
          <div className="category-grid">
            {categoriessection.categories.map((category, index) => (
              <div key={index} className="category-card" onClick={()=>{navigate(`/${category.name}`)}}>
                <img src={category.image} alt={category.name} />
                <h3>{category.name}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Special Offers */}
        <section className="offers">
          <h2>Special Offers</h2>
          <hr className="category-divider" />
          <p>Enjoy exclusive deals and discounts — because great food tastes even better when it’s on offer!</p>
          <div className="offer-grid">
            <div className="offer-card">
              <h3>Flat 20% Off on Pizzas</h3>
              <p>Grab your favorite cheesy pizza with a special weekend offer.</p>
            </div>
            <div className="offer-card">
              <h3>Buy 1 Get 1 Free on Burgers</h3>
              <p>Double the flavor, double the fun — only on FoodieApp!</p>
            </div>
            <div className="offer-card">
              <h3>Free Dessert on Orders Above ₹499</h3>
              <p>Sweeten your meal with a complimentary treat.</p>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="why-choose">
          <h2>Why Choose FoodieApp?</h2>
          <hr className="category-divider" />
          <ul>
            <li>Super-fast delivery right to your doorstep</li>
            <li>Wide range of cuisines and restaurants</li>
            <li>Safe and easy online payments</li>
            <li>Trusted by thousands of happy customers</li>
          </ul>
        </section>

        <footer className="home-footer">
          <p>Made with by FoodieApp — Bringing food and smiles together.</p>
        </footer>
      </div>
    </div>
  )
}
