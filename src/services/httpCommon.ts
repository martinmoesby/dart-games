import axios from "axios";

export default axios.create({
    baseURL: "https://localhost:5000/api",
    headers:{
        "Content-type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
    }
});

// TODO - add interceptors to correctly inject AuthorizationHeaders

