import React, { useContext, useEffect } from 'react'
import { Mycontext } from '../App'
import { getpizzas } from '../Functions/Getpizzas'
import '../Categories_styles/Pizzas.css'
import { getlocalstorage } from '../Functions/Getlocalstorage'
import { addcart } from '../Functions/Addtocart'
import { disablecartbutton } from '../Functions/Disablecartbutton'
import { restrictuser } from '../Functions/Restrictuser'
import { useNavigate } from 'react-router-dom'
import { Snackbar, Alert, Button } from "@mui/material";
import { loader } from '../Loader/Loader'
export const Pizzas = () => {
  const {
    pizzalist,
    setPizzalist,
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
    getpizzas(setPizzalist)
  }, [])
  return (
    <div className="pizzas-container">
      <h1 className="pizzas-title">Pizzas</h1>

      <div className="pizzas-grid">
        {pizzalist.length > 0 ? pizzalist.map((data, index) => (
          <div className="pizza-card" key={index}>
            {data.offer > 0 && (
              <span className="pizza-offer">{data.offer}% OFF</span>
            )}
            <img src={data.image} alt={data.name} className="pizza-image" />

            <h3 className="pizza-name">{data.name}</h3>
            <p className="pizza-type">{data.type}</p>
            {data.defaultprice > 0 ? <p className="pizza-defaultprice">₹{data.defaultprice}</p> : ""}

            <p className="pizza-price">₹{data.price}</p>
            <p className="pizza-description">{data.description}</p>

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
