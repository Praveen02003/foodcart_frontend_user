import axios from "../Axios/Axios.js"

export const getloginuserdata = async () => {
    const token=localStorage.getItem("token")
    const userdata = {
        usertoken: token
    }
    try {
        const response = await axios.post('/getuserdata', userdata, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            }
        })
        localStorage.setItem("username",JSON.stringify(response.data.message.name))
        localStorage.setItem("usermail",JSON.stringify(response.data.message.mail))

        const usermail=localStorage.getItem("usermail")

        const cartitems=JSON.parse(localStorage.getItem("cartitems")) || JSON.parse(localStorage.getItem(`${usermail}cartitems`)) || {}
        const cartquantity=JSON.parse(localStorage.getItem("cartquantity")) || JSON.parse(localStorage.getItem(`${usermail}cartquantity`)) || {}
        const carttotal=JSON.parse(localStorage.getItem("carttotal")) || JSON.parse(localStorage.getItem(`${usermail}carttotal`)) || {}


        localStorage.setItem(`${usermail}cartitems`,JSON.stringify(cartitems))
        localStorage.setItem(`${usermail}cartquantity`,JSON.stringify(cartquantity))
        localStorage.setItem(`${usermail}carttotal`,JSON.stringify(carttotal))
        
        localStorage.removeItem("cartitems")
        localStorage.removeItem("cartquantity")
        localStorage.removeItem("carttotal")

    } catch (error) {
        console.log("error");

    }
}