import React, { useContext, useEffect } from 'react'
import { Mycontext } from '../App'
import axios from '../Axios/Axios.js'
import '../Categories_styles/Beverages.css'
import { getbeverages } from '../Functions/Getbeverages.js'
import { addcart } from '../Functions/Addtocart.js'
import { getlocalstorage } from '../Functions/Getlocalstorage.js'
import { disablecartbutton } from '../Functions/Disablecartbutton.js'
import { useNavigate } from 'react-router-dom'
import { restrictuser } from '../Functions/Restrictuser.js'
import { Snackbar, Alert, Button } from "@mui/material";
import { loader } from '../Loader/Loader.js'
export const Beverages = () => {
  const {
    beverageslist,
    setBeverageslist,
    addtocart,
    setAddtocart,
    cartquantity,
    setCartquantity,
    open,
    setOpen,
    severity,
    setSeverity,
    message,
    setMessage
  } = useContext(Mycontext)

  const navigate = useNavigate()

  useEffect(() => {
    // restrictuser(navigate)
    getlocalstorage(setAddtocart, setCartquantity)
    getbeverages(setBeverageslist)
  }, [])
  return (
    <div className="beverages-container">
      <h1 className="beverages-title">Beverages</h1>

      <div className="beverages-grid">
        {beverageslist.length > 0 ? beverageslist.map((data, index) => (
          <div className="beverage-card" key={index}>
            {data.offer > 0 && (
              <span className="beverage-offer">{data.offer}% OFF</span>
            )}
            <img src={data.image} alt={data.name} className="beverage-image" />

            <h3 className="beverage-name">{data.name}</h3>
            <p className="beverage-type">{data.type}</p>
            {data.defaultprice > 0 ? <p className="beverage-defaultprice">₹{data.defaultprice}</p> : ""}

            <p className="beverage-price">₹{data.price}</p>

            <p className="beverage-description">{data.description}</p>

            {/* Add to Cart Button */}
            {disablecartbutton(data, addtocart, setAddtocart, cartquantity, setCartquantity, setOpen, setSeverity, setMessage)}
          </div>
        )) : loader()}
      </div>
      <Snackbar
        open={open}
        autoHideDuration={500}
        onClose={() => setOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity={severity} onClose={() => setOpen(false)} >
          {message}
        </Alert>
      </Snackbar>
    </div>

  )
}
