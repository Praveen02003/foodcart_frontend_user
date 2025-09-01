import axios from "axios";


const api = axios.create({
  baseURL: "https://foodcart-backend-user.onrender.com/",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;