import React, { useContext, useEffect } from 'react'
import { Mycontext } from '../App'
import { gettotalprice } from '../Functions/Gettotalprice'
import { getcartdetails } from '../Functions/Getcartdetails'
import { useNavigate } from 'react-router-dom'
import '../Checkout/Checkout.css'
import { restrictuser } from '../Functions/Restrictuser'
export const Checkout = () => {
  const {
    cartdata,
    setCartdata
  } = useContext(Mycontext)

  const navigate = useNavigate()

  useEffect(() => {
    restrictuser(navigate)
    getcartdetails(setCartdata)
    gettotalprice(cartdata)
  }, [])
  return (
    <div className="checkout-container">
      <h1 className="checkout-title">Checkout</h1>

      <table className="checkout-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Item Name</th>
            <th>Type</th>
            <th>Price</th>
            <th>Quantity</th>
          </tr>
        </thead>

        <tbody>
          {cartdata.length === 0 ? (
            <p>No items to checkout</p>
          ) : (
            cartdata.map((data, index) => {
              const usermail = localStorage.getItem("usermail") || ""
              const cartquantity = JSON.parse(localStorage.getItem("cartquantity")) || JSON.parse(localStorage.getItem(`${usermail}cartquantity`)) || {};
              return (
                <tr key={index}>
                  <td>
                    <img src={data.image} alt={data.name} className="checkout-item-image" />
                  </td>
                  <td>{data.name}</td>
                  <td>{data.type}</td>
                  <td>₹{data.price}</td>
                  <td>{cartquantity[data.name]}</td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>

      <hr className="checkout-divider" />

      <div className="checkout-total-section">
        <h3 className="checkout-total-text">Total Amount: ₹{gettotalprice(cartdata)}</h3>
        <button
          className="checkout-final-btn"
          onClick={() => {
            navigate('/payment');
          }}
        >
          Final Checkout
        </button>
      </div>
    </div>

  )
}
