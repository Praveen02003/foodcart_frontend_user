import React, { useContext, useEffect } from 'react'
import { Mycontext } from '../App'
import { getsalads } from '../Functions/Getsalads'
import '../Categories_styles/Salads.css'
import { getlocalstorage } from '../Functions/Getlocalstorage'
import { addcart } from '../Functions/Addtocart'
import { disablecartbutton } from '../Functions/Disablecartbutton'
import { useNavigate } from 'react-router-dom'
import { restrictuser } from '../Functions/Restrictuser'
export const Salads = () => {
  const {
    saladslist,
    setSaladslist,
    addtocart,
    setAddtocart,
    cartquantity,
    setCartquantity
  } = useContext(Mycontext)

  const navigate=useNavigate()

  useEffect(() => {
    // restrictuser(navigate)
    getlocalstorage(setAddtocart, setCartquantity)
    getsalads(setSaladslist)
  }, [])
  return (
    <div className="salads-container">
      <h1 className="salads-title">Salads</h1>

      <div className="salads-grid">
        {saladslist.map((data, index) => (
          <div className="salad-card" key={index}>
            {data.offer > 0 && (
              <span className="salad-offer">{data.offer}% OFF</span>
            )}
            <img src={data.image} alt={data.name} className="salad-image" />

            <h3 className="salad-name">{data.name}</h3>
            <p className="salad-type">{data.type}</p>
            <p className="salad-price">₹{data.price}</p>
            <p className="salad-description">{data.description}</p>

            {disablecartbutton(data, addtocart, setAddtocart, cartquantity, setCartquantity)}
          </div>
        ))}
      </div>
    </div>

  )
}
