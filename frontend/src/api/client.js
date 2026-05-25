import axios from "axios";

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

const apiRequest = async (promise) => {
  try {
    const response = await promise;
    return { data: response.data, error: null };
  } catch (error) {
    const message = error.response?.data?.message || "Something went wrong";
    return { data: null, error: message };
  }
};

export { client, apiRequest };
