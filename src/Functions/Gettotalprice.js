export const gettotalprice = (cartdata) => {
    const token = localStorage.getItem("token")
    const usermail = localStorage.getItem("usermail") || ""
    const cartquantity = JSON.parse(localStorage.getItem("cartquantity")) || JSON.parse(localStorage.getItem(`${usermail}cartquantity`)) || {}
    const carttotalprice = cartdata.reduce((sum, item) => {
        const total = sum + (item.price * cartquantity[item.name])
        if (token) {
            localStorage.setItem(`${usermail}carttotal`, total)
        }
        else {
            localStorage.setItem("carttotal", total)
        }
        return total

    }, 0)
    return (carttotalprice)
}