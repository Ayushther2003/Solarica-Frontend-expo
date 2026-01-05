// axiosClientLeads.ts
import { store } from "@/app/store/store";
import axios from "axios";

const axiosClientLeads = axios.create({
  baseURL: "http://192.168.43.177:5000/api/v1",
  timeout: 15000,
});

axiosClientLeads.interceptors.request.use((config) => {
  const token = store.getState().auth.token;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

axiosClientLeads.interceptors.response.use(
  (res) => res,
  (err) => {
    console.log("Leads API Error", err.response?.data);
    throw err;
  }
);

export default axiosClientLeads;
