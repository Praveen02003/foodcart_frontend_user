import React, { useContext, useEffect } from 'react'
import { Mycontext } from '../App'
import { getrolls } from '../Functions/Getrolls'
import '../Categories_styles/Rolls.css'
import { getlocalstorage } from '../Functions/Getlocalstorage'
import { addcart } from '../Functions/Addtocart'
import { disablecartbutton } from '../Functions/Disablecartbutton'
import { restrictuser } from '../Functions/Restrictuser'
import { useNavigate } from 'react-router-dom'
import { Snackbar, Alert, Button } from "@mui/material";
import { loader } from '../Loader/Loader'
export const Rolls = () => {
  const {
    rollslist,
    setRollslist,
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
    getrolls(setRollslist)
  }, [])
  return (
    <div className="rolls-container">
      <h1 className="rolls-title">Rolls</h1>

      <div className="rolls-grid">
        {rollslist.length > 0 ? rollslist.map((data, index) => (
          <div className="roll-card" key={index}>
            {data.offer > 0 && (
              <span className="roll-offer">{data.offer}% OFF</span>
            )}
            <img src={data.image} alt={data.name} className="roll-image" />

            <h3 className="roll-name">{data.name}</h3>
            <p className="roll-type">{data.type}</p>
            {data.defaultprice > 0 ? <p className="roll-defaultprice">₹{data.defaultprice}</p> : ""}

            <p className="roll-price">₹{data.price}</p>
            <p className="roll-description">{data.description}</p>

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
