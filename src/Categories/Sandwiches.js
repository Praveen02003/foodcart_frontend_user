import React, { useContext, useEffect } from 'react'
import { Mycontext } from '../App'
import { getsandwiches } from '../Functions/Getsandwiches'
import '../Categories_styles/Sandwiches.css'
import { getlocalstorage } from '../Functions/Getlocalstorage'
import { addcart } from '../Functions/Addtocart'
import { disablecartbutton } from '../Functions/Disablecartbutton'
import { restrictuser } from '../Functions/Restrictuser'
import { useNavigate } from 'react-router-dom'
import { Snackbar, Alert, Button } from "@mui/material";
import { loader } from '../Loader/Loader'
export const Sandwiches = () => {
  const {
    sandwichlist,
    setSandwichlist,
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
    getsandwiches(setSandwichlist)
  }, [])
  return (
    <div className="sandwiches-container">
      <h1 className="sandwiches-title">Sandwiches</h1>

      <div className="sandwiches-grid">
        {sandwichlist.length > 0 ? sandwichlist.map((data, index) => (
          <div className="sandwich-card" key={index}>
            {data.offer > 0 && (
              <span className="sandwich-offer">{data.offer}% OFF</span>
            )}
            <img src={data.image} alt={data.name} className="sandwich-image" />

            <h3 className="sandwich-name">{data.name}</h3>
            <p className="sandwich-type">{data.type}</p>
            {data.defaultprice > 0 ? <p className="sandwich-defaultprice">₹{data.defaultprice}</p> : ""}

            <p className="sandwich-price">₹{data.price}</p>
            <p className="sandwich-description">{data.description}</p>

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
