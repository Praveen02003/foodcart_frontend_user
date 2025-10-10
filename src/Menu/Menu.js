import React, { useEffect } from 'react'
import categoriessection from '../Json/images.json'
import { useNavigate } from 'react-router-dom'
import '../Menu/Menu.css'
import { restrictuser } from '../Functions/Restrictuser'
export const Menu = () => {
  const navigate = useNavigate()
  // useEffect(()=>{
  //   restrictuser(navigate)
  // },[])
  return (
    <div className="menu-main">
      <h1 className="menu-heading">Our Menu</h1>

      <section className="menu-popular-section">
        <h2 className="menu-subheading">Popular Categories</h2>
        <hr className="menu-divider" />
        <p className="menu-intro">Discover our delicious food categories and pick your favorite dishes!</p>

        <div className="menu-categories-grid">
          {/* Using your content */}
          {categoriessection.categories.map((category, index) => (
            <div
              key={index}
              className="menu-category-card"
              onClick={() => navigate(`/${category.name}`)}
            >
              <div className="menu-category-image-wrapper">
                <img src={category.image} alt={category.name} className="menu-category-image" />
              </div>
              <div className="menu-category-text">
                <h3 className="menu-category-name">{category.name}</h3>
                <p className="menu-category-desc">{category.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>



  )
}
