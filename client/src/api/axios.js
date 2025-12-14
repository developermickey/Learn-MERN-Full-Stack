import axios from "axios";


const api = axios.create({
    baseURL: "http://localhost:8000/api", //backend url
    withCredentials: true, // allow cookies
})

export default api;