import axios from '../Axios/Axios.js'
export const getsoups = async (setSoupslist) => {
    try {
        const response = await axios.get('/soups')
        setSoupslist(response.data.message)
    } catch (error) {
        console.log("error");

    }
}