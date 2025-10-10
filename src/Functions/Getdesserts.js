import axios from '../Axios/Axios.js'
export const getdesserts = async (setDessertlist) => {
    try {
        const response = await axios.get('/desserts')
        setDessertlist(response.data.message)
    } catch (error) {
        console.log("error");

    }
}