import React, { useContext, useEffect } from 'react'
import { Mycontext } from '../App'
import { getburgers } from '../Functions/Getburgers'
import '../Categories_styles/Burgers.css'
import { getlocalstorage } from '../Functions/Getlocalstorage'
import { addcart } from '../Functions/Addtocart'
import { disablecartbutton } from '../Functions/Disablecartbutton'
import { useNavigate } from 'react-router-dom'
import { restrictuser } from '../Functions/Restrictuser'
export const Burgers = () => {
  const {
    burgerlist,
    setBurgerlist,
    addtocart,
    setAddtocart,
    cartquantity,
    setCartquantity
  } = useContext(Mycontext)


  const navigate=useNavigate()

  useEffect(() => {
    // restrictuser(navigate)
    getlocalstorage(setAddtocart, setCartquantity)
    getburgers(setBurgerlist)
  }, [])
  return (
    <div className="burgers-container">
      <h1 className="burgers-title">Burgers</h1>

      <div className="burgers-grid">
        {burgerlist.map((data, index) => (
          <div className="burger-card" key={index}>
            <img src={data.image} alt={data.name} className="burger-image" />

            <h3 className="burger-name">{data.name}</h3>
            <p className="burger-type">{data.type}</p>
            <p className="burger-price">₹{data.price}</p>

            {data.offer > 0 && (
              <span className="burger-offer">{data.offer}% OFF</span>
            )}

            <p className="burger-description">{data.description}</p>
            {disablecartbutton(data, addtocart, setAddtocart, cartquantity, setCartquantity)}
          </div>
        ))}
      </div>
    </div>

  )
}
