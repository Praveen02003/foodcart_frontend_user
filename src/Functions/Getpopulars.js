import axios from '../Axios/Axios.js'
export const getpopulars = async (setPopularslist) => {
    try {
        const response = await axios.get('/populars')
        setPopularslist(response.data.message)
    } catch (error) {
        console.log("error");

    }
}