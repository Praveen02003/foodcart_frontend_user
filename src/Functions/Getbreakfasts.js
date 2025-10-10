import axios from '../Axios/Axios.js'
export const getbreakfasts = async (setBreakfastlist) => {
    try {
        const response = await axios.get('/breakfasts')
        setBreakfastlist(response.data.message)
    } catch (error) {
        console.log("error");

    }
}