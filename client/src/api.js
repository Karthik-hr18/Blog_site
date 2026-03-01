import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8000/api",
});

// Automatically attach the JWT token to every request
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// If a 401 is returned, clear the token and redirect to login
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            localStorage.removeItem("token");
            window.location.href = "/UserLogin";
        }
        return Promise.reject(error);
    }
);

export default api;
