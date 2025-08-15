//intercept: intercepts any request we send and will automa add the correct headers so that we don't have to manually add it every
//axios intercept
import axios from "axios";
import { ACCESS_TOKEN } from "./constants";
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL, //import anything specified in the env file
});
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(ACCESS_TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`; //this is how uou pass a jwt access token
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
export default api;
