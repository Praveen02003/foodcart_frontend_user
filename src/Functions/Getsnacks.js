import axios from '../Axios/Axios.js'
export const getsnacks = async (setSnackslist) => {
    try {
        const response = await axios.get('/snacks')
        setSnackslist(response.data.message)
    } catch (error) {
        console.log("error");

    }
}