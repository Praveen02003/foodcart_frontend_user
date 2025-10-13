import React, { useContext, useEffect } from 'react'
import { Mycontext } from '../App'
import { getsalads } from '../Functions/Getsalads'
import '../Categories_styles/Salads.css'
import { getlocalstorage } from '../Functions/Getlocalstorage'
import { addcart } from '../Functions/Addtocart'
import { disablecartbutton } from '../Functions/Disablecartbutton'
import { useNavigate } from 'react-router-dom'
import { restrictuser } from '../Functions/Restrictuser'
import { Snackbar, Alert, Button } from "@mui/material";
import { loader } from '../Loader/Loader'
export const Salads = () => {
  const {
    saladslist,
    setSaladslist,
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
    getsalads(setSaladslist)
  }, [])
  return (
    <div className="salads-container">
      <h1 className="salads-title">Salads</h1>

      <div className="salads-grid">
        {saladslist.length > 0 ? saladslist.map((data, index) => (
          <div className="salad-card" key={index}>
            {data.offer > 0 && (
              <span className="salad-offer">{data.offer}% OFF</span>
            )}
            <img src={data.image} alt={data.name} className="salad-image" />

            <h3 className="salad-name">{data.name}</h3>
            <p className="salad-type">{data.type}</p>
            {data.defaultprice > 0 ? <p className="salad-defaultprice">₹{data.defaultprice}</p> : ""}

            <p className="salad-price">₹{data.price}</p>
            <p className="salad-description">{data.description}</p>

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
