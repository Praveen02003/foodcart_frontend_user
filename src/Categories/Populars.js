import React, { useContext, useEffect } from 'react'
import { Mycontext } from '../App'
import { getpopulars } from '../Functions/Getpopulars'
import '../Categories_styles/Populars.css'
import { getlocalstorage } from '../Functions/Getlocalstorage'
import { addcart } from '../Functions/Addtocart'
import { disablecartbutton } from '../Functions/Disablecartbutton'
import { useNavigate } from 'react-router-dom'
import { restrictuser } from '../Functions/Restrictuser'
export const Populars = () => {
  const {
    popularslist,
    setPopularslist,
    addtocart,
    setAddtocart,
    cartquantity,
    setCartquantity
  } = useContext(Mycontext)

  const navigate=useNavigate()

  useEffect(() => {
    // restrictuser(navigate)
    getlocalstorage(setAddtocart, setCartquantity)
    getpopulars(setPopularslist)
  }, [])
  return (
    <div className="populars-container">
      <h1 className="populars-title">Populars</h1>

      <div className="populars-grid">
        {popularslist.map((data, index) => (
          <div className="popular-card" key={index}>
            {data.offer > 0 && (
              <span className="popular-offer">{data.offer}% OFF</span>
            )}
            <img src={data.image} alt={data.name} className="popular-image" />

            <h3 className="popular-name">{data.name}</h3>
            <p className="popular-type">{data.type}</p>
            <p className="popular-price">₹{data.price}</p>
            <p className="popular-description">{data.description}</p>

            {disablecartbutton(data, addtocart, setAddtocart, cartquantity, setCartquantity)}
          </div>
        ))}
      </div>
    </div>

  )
}
