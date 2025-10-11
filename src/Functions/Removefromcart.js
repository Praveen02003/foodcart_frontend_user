export const removefromcart = (data, count, setCount, setOpen, setSeverity, setMessage) => {
    const token = localStorage.getItem("token")
    const usermail = localStorage.getItem("usermail") || ""
    const cartdata = JSON.parse(localStorage.getItem("cartitems")) || JSON.parse(localStorage.getItem(`${usermail}cartitems`)) || {}
    const cartquantity = JSON.parse(localStorage.getItem("cartquantity")) || JSON.parse(localStorage.getItem(`${usermail}cartquantity`)) || {}
    // console.log(cartdata);
    if (data.name in cartdata) {
        if (data.name in cartquantity) {
            delete cartdata[data.name]
            delete cartquantity[data.name]
            setOpen(true)
            setMessage("Item removed")
            setSeverity("success")
            if (token) {
                localStorage.setItem(`${usermail}cartitems`, JSON.stringify(cartdata))
                localStorage.setItem(`${usermail}cartquantity`, JSON.stringify(cartquantity))
                setCount(count + 1)
            }
            else {
                localStorage.setItem("cartitems", JSON.stringify(cartdata))
                localStorage.setItem("cartquantity", JSON.stringify(cartquantity))
                setCount(count + 1)
            }
        }
    }


}