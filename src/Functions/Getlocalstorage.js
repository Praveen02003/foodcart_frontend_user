export const getlocalstorage = (setAddtocart, setCartquantity) => {
    const usermail = localStorage.getItem("usermail") || ""
    const cartdata = JSON.parse(localStorage.getItem("cartitems")) || JSON.parse(localStorage.getItem(`${usermail}cartitems`)) || {}
    const cartquantity = JSON.parse(localStorage.getItem("cartquantity")) || JSON.parse(localStorage.getItem(`${usermail}cartquantity`)) || {}
    setAddtocart(cartdata)
    setCartquantity(cartquantity)
}