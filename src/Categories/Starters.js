import React, { useContext, useEffect } from 'react'
import { Mycontext } from '../App'
import { getstarters } from '../Functions/Getstarters'
import '../Categories_styles/Starters.css'
import { getlocalstorage } from '../Functions/Getlocalstorage'
import { addcart } from '../Functions/Addtocart'
import { disablecartbutton } from '../Functions/Disablecartbutton'
import { restrictuser } from '../Functions/Restrictuser'
import { useNavigate } from 'react-router-dom'
import { Snackbar, Alert, Button } from "@mui/material";
import { loader } from '../Loader/Loader'
export const Starters = () => {
  const {
    starterslist,
    setStarterslist,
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
    getstarters(setStarterslist)
  }, [])
  return (
    <div className="starters-container">
      <h1 className="starters-title">Starters</h1>

      <div className="starters-grid">
        {starterslist.length > 0 ? starterslist.map((data, index) => (
          <div className="starter-card" key={index}>
            {data.offer > 0 && (
              <span className="starter-offer">{data.offer}% OFF</span>
            )}
            <img src={data.image} alt={data.name} className="starter-image" />

            <h3 className="starter-name">{data.name}</h3>
            <p className="starter-type">{data.type}</p>
            {data.defaultprice > 0 ? <p className="starter-defaultprice">₹{data.defaultprice}</p> : ""}

            <p className="starter-price">₹{data.price}</p>
            <p className="starter-description">{data.description}</p>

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
