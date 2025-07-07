import axios from "axios";

const API_BASE = "https://setspacebackend.in-sciencelabs.com";

export const sendContactRequest = async (data) => {
  try {
    const response = await axios.post(`${API_BASE}/contact`, data);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Failed to send contact request" };
  }
};

export const sendSubscribeRequest = async (email) => {
  try {
    const response = await axios.post(`${API_BASE}/subscribe`, { email });
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      return error.response.data;
    }
    return {
      success: false,
      message: "Network or server error. Please try again.",
    };
  }
};
