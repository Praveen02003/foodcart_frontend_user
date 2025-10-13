import React, { useContext, useEffect } from 'react'
import { Mycontext } from '../App'
import { getoffers } from '../Functions/Getoffers'
import '../Offer/Offer.css'
import { getlocalstorage } from '../Functions/Getlocalstorage'
import { addcart } from '../Functions/Addtocart'
import { disablecartbutton } from '../Functions/Disablecartbutton'
import { restrictuser } from '../Functions/Restrictuser'
import { useNavigate } from 'react-router-dom'
import { Snackbar, Alert, Button } from "@mui/material";
import { loader } from '../Loader/Loader'
export const Offer = () => {
  const {
    offerslist,
    setOfferslist,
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
    getoffers(setOfferslist)
  }, [])
  return (
    <div className="offers-container">
      <h1 className="offers-title">Special Offers</h1>

      <div className="offers-grid">
        {offerslist.length > 0 ? offerslist.map((data, index) => {

          return (
            <div className="offer-card" key={index}>
              {data.offer > 0 && (
                <span className="offer-badge">{data.offer}% OFF</span>
              )}

              <img src={data.image} alt={data.name} className="offer-image" />

              <h3 className="offer-name">{data.name}</h3>
              <p className="offer-type">{data.type}</p>
              {data.defaultprice > 0 ? <p className="offer-defaultprice">₹{data.defaultprice}</p> : ""}
              <p className="offer-price">₹{data.price}</p>

              <p className="offer-description">{data.description}</p>
              {disablecartbutton(data, addtocart, setAddtocart, cartquantity, setCartquantity, setOpen, setSeverity, setMessage)}
            </div>
          )

        }) : loader()}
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
