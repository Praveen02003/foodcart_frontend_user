import React, { useContext, useEffect } from 'react'
import { Mycontext } from '../App'
import { getpizzas } from '../Functions/Getpizzas'
import '../Categories_styles/Pizzas.css'
import { getlocalstorage } from '../Functions/Getlocalstorage'
import { addcart } from '../Functions/Addtocart'
import { disablecartbutton } from '../Functions/Disablecartbutton'
import { restrictuser } from '../Functions/Restrictuser'
import { useNavigate } from 'react-router-dom'
export const Pizzas = () => {
  const {
    pizzalist,
    setPizzalist,
    addtocart,
    setAddtocart,
    cartquantity,
    setCartquantity
  } = useContext(Mycontext)


  const navigate=useNavigate()

  useEffect(() => {
    // restrictuser(navigate)
    getlocalstorage(setAddtocart, setCartquantity)
    getpizzas(setPizzalist)
  }, [])
  return (
    <div className="pizzas-container">
      <h1 className="pizzas-title">Pizzas</h1>

      <div className="pizzas-grid">
        {pizzalist.map((data, index) => (
          <div className="pizza-card" key={index}>
            {data.offer > 0 && (
              <span className="pizza-offer">{data.offer}% OFF</span>
            )}
            <img src={data.image} alt={data.name} className="pizza-image" />

            <h3 className="pizza-name">{data.name}</h3>
            <p className="pizza-type">{data.type}</p>
            <p className="pizza-price">₹{data.price}</p>
            <p className="pizza-description">{data.description}</p>

            {disablecartbutton(data, addtocart, setAddtocart, cartquantity, setCartquantity)}
          </div>
        ))}
      </div>
    </div>

  )
}
