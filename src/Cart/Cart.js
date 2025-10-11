import React, { useContext, useEffect } from 'react'
import { Mycontext } from '../App'
import { getcartdetails } from '../Functions/Getcartdetails'
import '../Cart/Cart.css'
import { useNavigate } from 'react-router-dom'
import { removefromcart } from '../Functions/Removefromcart'
import { Loader } from '../Loader/Loader'
import { updatequantity } from '../Functions/Updatequantity'
import { gettotalprice } from '../Functions/Gettotalprice'
import { Snackbar, Alert, Button } from "@mui/material";
export const Cart = () => {
  const {
    cartdata,
    setCartdata,
    count,
    setCount,
    open,
    setOpen,
    severity,
    setSeverity,
    message,
    setMessage
  } = useContext(Mycontext)

  const navigate = useNavigate()

  useEffect(() => {
    getcartdetails(setCartdata)
  }, [count])
  return (
    <div className="cart-container">
      <h1 className="cart-title">Your Cart</h1>

      <table className="cart-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Item Name</th>
            <th>Type</th>
            <th>Price</th>
            <th>Offer</th>
            <th>Quantity</th>
            <th>Options</th>
          </tr>
        </thead>
        <tbody>
          {cartdata.length === 0 ? <p>No items in the cart</p> : cartdata.map((data, index) => {
            const usermail = localStorage.getItem("usermail") || ""
            const cartquantity = JSON.parse(localStorage.getItem("cartquantity")) || JSON.parse(localStorage.getItem(`${usermail}cartquantity`)) || {}
            return (
              <tr key={index}>
                <td>
                  <img src={data.image} alt={data.name} className="cart-table-image" />
                </td>
                <td>{data.name}</td>
                <td>{data.type}</td>
                <td>₹{data.price}</td>
                <td>
                  {data.offer > 0 ? (
                    <span className="cart-offer-badge">{data.offer}% OFF</span>
                  ) : (
                    "-"
                  )}
                </td>
                <td>
                  <div className="cart-quantity">
                    <button className="cart-btn" onClick={() => { updatequantity(count, setCount, "dec", data, null) }}>-</button>
                    <input type="number" className="cart-input" onChange={(event) => { updatequantity("inp", data, event.target.value) }} value={cartquantity[data.name]} />
                    <button className="cart-btn" onClick={() => { updatequantity(count, setCount, "inc", data, null) }}>+</button>
                  </div>
                </td>
                <td>
                  <button className="cart-remove-btn" onClick={() => { removefromcart(data, count, setCount, setOpen, setSeverity, setMessage) }}>Remove</button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      {/* Horizontal line */}
      <hr className="cart-divider" />

      {/* Total section */}
      <div className="cart-total">
        <h3>Total Amount: ₹{gettotalprice(cartdata)}</h3>
        <button className="checkout-btn" onClick={() => { navigate('/checkout') }}>Checkout</button>
      </div>
      <Snackbar
        open={open}
        autoHideDuration={500}
        onClose={() => setOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity={severity} onClose={() => setOpen(false)} >
          {message}
        </Alert>
      </Snackbar>
    </div>




  )
}
