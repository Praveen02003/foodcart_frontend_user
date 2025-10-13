import React, { useContext, useEffect } from 'react'
import { Mycontext } from '../App'
import { getsnacks } from '../Functions/Getsnacks'
import '../Categories_styles/Snacks.css'
import { getlocalstorage } from '../Functions/Getlocalstorage'
import { addcart } from '../Functions/Addtocart'
import { disablecartbutton } from '../Functions/Disablecartbutton'
import { useNavigate } from 'react-router-dom'
import { restrictuser } from '../Functions/Restrictuser'
import { Snackbar, Alert, Button } from "@mui/material";
import { loader } from '../Loader/Loader'
export const Snacks = () => {
  const {
    snackslist,
    setSnackslist,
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
    getsnacks(setSnackslist)
  }, [])
  return (
    <div className="snacks-container">
      <h1 className="snacks-title">Snacks</h1>

      <div className="snacks-grid">
        {snackslist.length > 0 ? snackslist.map((data, index) => (
          <div className="snack-card" key={index}>
            {data.offer > 0 && (
              <span className="snack-offer">{data.offer}% OFF</span>
            )}
            <img src={data.image} alt={data.name} className="snack-image" />

            <h3 className="snack-name">{data.name}</h3>
            <p className="snack-type">{data.type}</p>
            {data.defaultprice > 0 ? <p className="snack-defaultprice">₹{data.defaultprice}</p> : ""}

            <p className="snack-price">₹{data.price}</p>
            <p className="snack-description">{data.description}</p>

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
