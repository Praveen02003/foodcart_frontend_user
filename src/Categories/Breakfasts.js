import React, { useContext, useEffect } from 'react'
import { Mycontext } from '../App'
import { getbreakfasts } from '../Functions/Getbreakfasts'
import '../Categories_styles/Breakfasts.css'
import { getlocalstorage } from '../Functions/Getlocalstorage'
import { addcart } from '../Functions/Addtocart'
import { disablecartbutton } from '../Functions/Disablecartbutton'
import { useNavigate } from 'react-router-dom'
import { restrictuser } from '../Functions/Restrictuser'
import { Snackbar, Alert, Button } from "@mui/material";
import { loader } from '../Loader/Loader'
export const Breakfasts = () => {
  const {
    breakfastlist,
    setBreakfastlist,
    addtocart,
    setAddtocart,
    cartquantity,
    setCartquantity, open,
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
    getbreakfasts(setBreakfastlist)
  }, [])
  return (
    <div className="breakfasts-container">
      <h1 className="breakfasts-title">Breakfasts</h1>

      <div className="breakfasts-grid">
        {breakfastlist.length > 0 ? breakfastlist.map((data, index) => (
          <div className="breakfast-card" key={index}>
            {data.offer > 0 && (
              <span className="breakfast-offer">{data.offer}% OFF</span>
            )}

            <img src={data.image} alt={data.name} className="breakfast-image" />

            <h3 className="breakfast-name">{data.name}</h3>
            <p className="breakfast-type">{data.type}</p>
            {data.defaultprice > 0 ? <p className="breakfast-defaultprice">₹{data.defaultprice}</p> : ""}

            <p className="breakfast-price">₹{data.price}</p>


            <p className="breakfast-description">{data.description}</p>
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
