import axios from '../Axios/Axios.js'
export const getbeverages = async (setBeverageslist) => {
    try {
        const response = await axios.get('/beverages')
        setBeverageslist(response.data.message)
    } catch (error) {
        console.log("error");

    }
}