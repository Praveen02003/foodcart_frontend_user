export const addcart = (data, addtocart, setAddtocart, cartquantity, setCartquantity) => {
    const token = localStorage.getItem("token") || ""
    const usermail = localStorage.getItem("usermail") || ""
    const cartdata = { ...addtocart, [data.name]: data._id }
    const cartquantities = { ...cartquantity, [data.name]: 1 }
    if (token) {
        localStorage.setItem(`${usermail}cartitems`, JSON.stringify(cartdata))
        localStorage.setItem(`${usermail}cartquantity`, JSON.stringify(cartquantities))
        setAddtocart(cartdata)
        setCartquantity(cartquantities)
    }
    else {
        localStorage.setItem("cartitems", JSON.stringify(cartdata))
        localStorage.setItem("cartquantity", JSON.stringify(cartquantities))
        setAddtocart(cartdata)
        setCartquantity(cartquantities)
    }


}