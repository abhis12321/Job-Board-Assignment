import { API_ENDPOINTS } from "@/contants/apiEndPoints";
import { api } from "./interceptor";

export const jobsAPI = {
  getAllJobs: async () => {
    const response = await api.get(API_ENDPOINTS.POSTINGS.JOBS);
    return response.data;
  },
  getJobById: async (jobId) => {
    const response = await api.get(`${API_ENDPOINTS.POSTINGS.JOBS}/${jobId}`);
    return response.data;
  },
  addNewJob: async (formData) => {
    const response = await api.post(API_ENDPOINTS.POSTINGS.JOBS, formData);
    return response.data;
  },
  updateJob: async (formData) => {
    const response = await api.put(
      `${API_ENDPOINTS.POSTINGS.JOBS}/${formData.id}`,
      formData
    );
    return response.data;
  },
  deleteJob: async (id) => {
    const response = await api.delete(`${API_ENDPOINTS.POSTINGS.JOBS}/${id}`);
    return response.data;
  },
  applyToJob: async (formData) => {
    console.log(formData);
    const response = await api.post(
      `${API_ENDPOINTS.POSTINGS.APPLY}/${formData.jobId}`,
      formData
    );
    return response.data;
  },
};
