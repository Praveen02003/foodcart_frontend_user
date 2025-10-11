import axios from "../Axios/Axios.js"

export const getuserorders = async () => {
    const usermail = localStorage.getItem("usermail")
    const username = localStorage.getItem("username")
    const cartitems = localStorage.getItem(`${usermail}cartitems`)
    const cartquantity = localStorage.getItem(`${usermail}cartquantity`)
    const carttotal = localStorage.getItem(`${usermail}carttotal`)
    console.log("==>", typeof (carttotal));

    const userdata = {
        mail: usermail,
        username: username,
        items: cartitems,
        quantity: cartquantity,
        total: carttotal
    }
    try {
        const response = await axios.post('/orders', userdata)
        console.log(response.data.message);
        
    } catch (error) {
        console.log("error");

    }
}