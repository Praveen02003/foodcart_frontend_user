import axios from '../Axios/Axios.js'
export const getsalads = async (setSaladslist) => {
    try {
        const response = await axios.get('/salads')
        setSaladslist(response.data.message)
    } catch (error) {
        console.log("error");

    }
}