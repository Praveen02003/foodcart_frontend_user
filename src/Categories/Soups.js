import React, { useContext, useEffect } from 'react'
import { Mycontext } from '../App'
import { getsoups } from '../Functions/Getsoups'
import '../Categories_styles/Soups.css'
import { getlocalstorage } from '../Functions/Getlocalstorage'
import { addcart } from '../Functions/Addtocart'
import { disablecartbutton } from '../Functions/Disablecartbutton'
import { restrictuser } from '../Functions/Restrictuser'
import { useNavigate } from 'react-router-dom'
export const Soups = () => {
  const {
    soupslist,
    setSoupslist,
    addtocart,
    setAddtocart,
    cartquantity,
    setCartquantity
  } = useContext(Mycontext)

  const navigate=useNavigate()

  useEffect(() => {
    // restrictuser(navigate)
    getlocalstorage(setAddtocart, setCartquantity)
    getsoups(setSoupslist)
  }, [])
  return (
    <div className="soups-container">
      <h1 className="soups-title">Soups</h1>

      <div className="soups-grid">
        {soupslist.map((data, index) => (
          <div className="soup-card" key={index}>
            {data.offer > 0 && (
              <span className="soup-offer">{data.offer}% OFF</span>
            )}
            <img src={data.image} alt={data.name} className="soup-image" />

            <h3 className="soup-name">{data.name}</h3>
            <p className="soup-type">{data.type}</p>
            <p className="soup-price">₹{data.price}</p>
            <p className="soup-description">{data.description}</p>

            {disablecartbutton(data, addtocart, setAddtocart, cartquantity, setCartquantity)}
          </div>
        ))}
      </div>
    </div>

  )
}
