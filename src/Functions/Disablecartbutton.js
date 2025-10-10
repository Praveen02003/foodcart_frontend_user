import { addcart } from "./Addtocart"
import '../App.css'
export const disablecartbutton = (data, addtocart, setAddtocart, cartquantity, setCartquantity) => {
    const usermail = localStorage.getItem("usermail") || ""
    const cartdata = JSON.parse(localStorage.getItem("cartitems")) || JSON.parse(localStorage.getItem(`${usermail}cartitems`)) || {};
    const isInCart = data.name in cartdata;
    if (isInCart) {
        return (<button className="add-btn-disabled " onClick={() => { addcart(data, addtocart, setAddtocart, cartquantity, setCartquantity) }} disabled>Added to Cart</button>)
    }
    else {
        return (<button className="add-btn" onClick={() => { addcart(data, addtocart, setAddtocart, cartquantity, setCartquantity) }} >Add to Cart</button>)
    }

}