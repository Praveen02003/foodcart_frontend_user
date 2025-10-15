import axios from "../Axios/Axios.js"
import { getcarttotalprice } from "./Getcarttotalprice"

export const getqrcode = async (setQrcode) => {
    try {
        const totalprice = getcarttotalprice()
        const id = Math.random()
        const userdata = {
            amount: totalprice,
            orderId: id
        }
        const response = await axios.post('/generateqr', userdata)
        setQrcode(response.data.qrImage)

    } catch (error) {
        console.log("error");
        
    }

}
