import axios, { AxiosHeaders, AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from "axios";
import { useDispatch } from "react-redux";
import { requestSent, responseReceived } from "@/store/Slices/utilSlice"; // Adjust the path to your Redux slice
import Cookies from "js-cookie";

const axiosInstance: AxiosInstance = axios.create({
  baseURL: "", // Replace with your API base URL
  timeout: 10000,
});
axiosInstance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      const token = Cookies.get("access_token"); // Retrieve token from cookies
      if (token) {
        // Create an instance of AxiosHeaders to ensure compatibility
        const headers = new AxiosHeaders(config.headers);
        headers.set("Authentication", `Bearer ${token}`);
        
        // Update the config headers with the modified AxiosHeaders instance
        config.headers = headers;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

export const useApiServices = () => {
  const dispatch = useDispatch();

  const startLoader = () => dispatch(requestSent());
  const stopLoader = () => dispatch(responseReceived());

  const apiCall = async <T>(
    method: "get" | "post" | "put" | "delete",
    url: string,
    options: {
      data?: Record<string, any>;
      params?: Record<string, any>;
      headers?: Record<string, string>;
    } = {}
  ): Promise<T> => {
    startLoader();
    try {
      const { data, params, headers } = options;
      const response: AxiosResponse<T> = await axiosInstance.request<T>({
        method,
        url,
        data,
        params,
        headers,
      });
      return response.data;
    } catch (error) {
      console.error("API call error:", error);
      throw error;
    } finally {
      stopLoader();
    }
  };

  return {
    get: <T>(
      url: string,
      options?: {
        params?: Record<string, any>;
        headers?: Record<string, string>;
      }
    ) => apiCall<T>("get", url, options),
    post: <T>(
      url: string,
      options?: { data?: Record<string, any>; headers?: Record<string, string> }
    ) => apiCall<T>("post", url, options),
    put: <T>(
      url: string,
      options?: { data?: Record<string, any>; headers?: Record<string, string> }
    ) => apiCall<T>("put", url, options),
    delete: <T>(url: string, options?: { headers?: Record<string, string> }) =>
      apiCall<T>("delete", url, options),
  };
};
