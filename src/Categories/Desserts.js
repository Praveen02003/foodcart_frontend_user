import React, { useContext, useEffect } from 'react'
import { Mycontext } from '../App'
import { getdesserts } from '../Functions/Getdesserts'
import '../Categories_styles/Desserts.css'
import { getlocalstorage } from '../Functions/Getlocalstorage'
import { addcart } from '../Functions/Addtocart'
import { disablecartbutton } from '../Functions/Disablecartbutton'
import { restrictuser } from '../Functions/Restrictuser'
import { useNavigate } from 'react-router-dom'
import { Snackbar, Alert, Button } from "@mui/material";
import { loader } from '../Loader/Loader'
export const Desserts = () => {
  const {
    dessertlist,
    setDessertlist,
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
    getdesserts(setDessertlist)
  }, [])
  return (
    <div className="desserts-container">
      <h1 className="desserts-title">Desserts</h1>

      <div className="desserts-grid">
        {dessertlist.length > 0 ? dessertlist.map((data, index) => (
          <div className="dessert-card" key={index}>
            {data.offer > 0 && (
              <span className="dessert-offer">{data.offer}% OFF</span>
            )}
            <img src={data.image} alt={data.name} className="dessert-image" />

            <h3 className="dessert-name">{data.name}</h3>
            <p className="dessert-type">{data.type}</p>
            {data.defaultprice > 0 ? <p className="dessert-defaultprice">₹{data.defaultprice}</p> : ""}

            <p className="dessert-price">₹{data.price}</p>
            <p className="dessert-description">{data.description}</p>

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
