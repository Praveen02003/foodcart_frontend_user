import axios from '../Axios/Axios.js'
export const getoffers = async (setOfferslist) => {
    try {
        const response = await axios.get('/offers')
        setOfferslist(response.data.message)
    } catch (error) {
        console.log("error");

    }
}