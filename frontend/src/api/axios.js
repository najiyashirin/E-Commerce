import axios from 'axios'

// Note: I've updated the baseURL to http://localhost:5000/api 
// to match the port (5000) and the API prefix (/api) configured in your backend's server.js.
const api = axios.create({
    baseURL: 'http://localhost:5000/api', 
    headers: {
        'Content-Type': 'application/json',
    }
});

// AXIOS INTERCEPTOR: Automatically attach the JWT to all requests
api.interceptors.request.use(
    (config) => {
        // 1. Retrieve the token from localStorage
        const token = localStorage.getItem('authToken'); 

        // 2. If the token exists, attach it to the Authorization header
        if (token) {
            // Standard format: 'Bearer <token>'
            config.headers.Authorization = `Bearer ${token}`; 
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;