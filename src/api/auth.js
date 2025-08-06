import { API_ENDPOINTS } from "@/contants/apiEndPoints";
import { api } from "./interceptor";

export const authAPI = {
  signup: async (credentials) => {
    const response = await api.post(API_ENDPOINTS.AUTH.SIGNUP, credentials);
    return response.data;
  },
  signin: async (credentials) => {
    const response = await api.post(API_ENDPOINTS.AUTH.SIGNIN, credentials);
    return response.data;
  },
  signout: async (credentials) => {
    const response = await api.delete(API_ENDPOINTS.AUTH.SIGNIN, credentials);
    return response.data;
  },
};
