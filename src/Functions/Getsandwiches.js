import axios from '../Axios/Axios.js'
export const getsandwiches = async (setSandwichlist) => {
    try {
        const response = await axios.get('/sandwiches')
        setSandwichlist(response.data.message)
    } catch (error) {
        console.log("error");

    }
}