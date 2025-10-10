import axios from '../Axios/Axios.js'
export const getstarters = async (setStarterslist) => {
    try {
        const response = await axios.get('/starters')
        setStarterslist(response.data.message)
    } catch (error) {
        console.log("error");

    }
}