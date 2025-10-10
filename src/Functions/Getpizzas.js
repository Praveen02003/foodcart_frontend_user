import axios from '../Axios/Axios.js'
export const getpizzas = async (setPizzalist) => {
    try {
        const response = await axios.get('/pizzas')
        setPizzalist(response.data.message)
    } catch (error) {
        console.log("error");

    }
}