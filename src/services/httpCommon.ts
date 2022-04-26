import axios, { AxiosInstance, AxiosRequestConfig } from "axios";


const api: AxiosInstance =  axios.create({
    baseURL: process.env.REACT_APP_BASEURL || "https://localhost:5001/api",
    headers:{
        // "Content-type": "application/json",
    }
});

// TODO - add interceptors to correctly inject AuthorizationHeaders
// api.interceptors.request.use((config:AxiosRequestConfig) => {

//     const token = localStorage.getItem("token");

//     if (token) {
//         config.headers!["Authorization"] = `Bearer ${token}`;
//     }

//     return config;

// },(error) => {

//     console.error("API ERROR:", error);
//     return Promise.reject(error);

// });

export default api;
