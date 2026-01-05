import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://192.168.43.177:5000/api",
  timeout: 15000,
});

axiosClient.interceptors.request.use(async (config) => {
  // Add token from secure storage later
  return config;
});

axiosClient.interceptors.response.use(
  (res) => res,
  (err) => {
    console.log("API Error", err.response?.data);
    throw err;
  }
);

export default axiosClient;
