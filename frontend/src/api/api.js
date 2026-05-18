import axios from "axios";

const API = axios.create({
  baseURL:
    "https://employee-performance-ai-puvl.onrender.com/api"
});

export default API;