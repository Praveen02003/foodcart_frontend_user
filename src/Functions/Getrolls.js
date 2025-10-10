import axios from '../Axios/Axios.js'
export const getrolls = async (setRollslist) => {
    try {
        const response = await axios.get('/rolls')
        setRollslist(response.data.message)
    } catch (error) {
        console.log("error");

    }
}