export const getcarttotalprice=()=>{
    const usermail = localStorage.getItem("usermail") || ""
    const carttotal=localStorage.getItem("carttotal") || localStorage.getItem(`${usermail}carttotal`) || 0
    return(carttotal)
}


export const getcartlength=()=>{
    const usermail = localStorage.getItem("usermail") || ""
    const cartdata=JSON.parse(localStorage.getItem("cartquantity")) || JSON.parse(localStorage.getItem(`${usermail}cartquantity`)) || {}
    return(Object.keys(cartdata).length)
}