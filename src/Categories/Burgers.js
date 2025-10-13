import React, { useContext, useEffect } from 'react'
import { Mycontext } from '../App'
import { getburgers } from '../Functions/Getburgers'
import '../Categories_styles/Burgers.css'
import { getlocalstorage } from '../Functions/Getlocalstorage'
import { addcart } from '../Functions/Addtocart'
import { disablecartbutton } from '../Functions/Disablecartbutton'
import { useNavigate } from 'react-router-dom'
import { restrictuser } from '../Functions/Restrictuser'
import { Snackbar, Alert, Button } from "@mui/material";
import { loader } from '../Loader/Loader'
export const Burgers = () => {
  const {
    burgerlist,
    setBurgerlist,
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
    getburgers(setBurgerlist)
  }, [])
  return (
    <div className="burgers-container">
      <h1 className="burgers-title">Burgers</h1>

      <div className="burgers-grid">
        {burgerlist.length > 0 ? burgerlist.map((data, index) => (
          <div className="burger-card" key={index}>
            <img src={data.image} alt={data.name} className="burger-image" />

            <h3 className="burger-name">{data.name}</h3>
            <p className="burger-type">{data.type}</p>
            {data.defaultprice > 0 ? <p className="burger-defaultprice">₹{data.defaultprice}</p> : ""}

            <p className="burger-price">₹{data.price}</p>

            {data.offer > 0 && (
              <span className="burger-offer">{data.offer}% OFF</span>
            )}

            <p className="burger-description">{data.description}</p>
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
