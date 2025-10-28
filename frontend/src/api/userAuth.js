import api from "./axios" // Note: Changed to apiaxios based on your file naming

// The custom 'api' instance already has the base URL 'http://localhost:5000/api'.
// We need to add the specific router path: '/users' (from server.js)
export const signup = (data) => api.post("/users/signup", data) 
export const login = (data) => api.post("/users/login", data)