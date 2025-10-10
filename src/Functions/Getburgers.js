import axios from '../Axios/Axios.js'
export const getburgers = async (setBurgerlist) => {
    try {
        const response = await axios.get('/burgers')
        setBurgerlist(response.data.message)
    } catch (error) {
        console.log("error");

    }
}