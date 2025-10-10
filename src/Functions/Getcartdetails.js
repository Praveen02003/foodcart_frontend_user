import axios from "../Axios/Axios.js"

export const getcartdetails = async (setCartdata) => {
    const usermail = localStorage.getItem("usermail") || ""
    const cartitems = JSON.parse(localStorage.getItem("cartitems")) || JSON.parse(localStorage.getItem(`${usermail}cartitems`)) || {}
    const ids = Object.values(cartitems)
    // console.log(ids);
    const userdata={
        ids:ids
    }
    try {
        const response =await axios.post('/cartdetails',userdata)
        setCartdata(response.data.message)
    } catch (error) {
        console.log("error");
        
    }
}