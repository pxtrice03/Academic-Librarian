import axios from "axios";
import useAuthStore from "@/stores/useAuthStore";

/**
 * @param params - raw params
 * @returns params w/out "" and underfined
 */
export const cleanParams = (params: Record<string, string | number | undefined>) =>
    Object.fromEntries(Object.entries(params).filter(([, value]) => value !== "" && value !== undefined));

/**
    * Shared axios instance: every API call goes through it, so the /api prefix
    * is defined in one place (VITE_API_URL).
    */
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL ?? "/api", // prefix read from the env file
    headers: { "Content-Type": "application/json" }, // JSON by default
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if(axios.isAxiosError(error) && error.response?.status === 401 && useAuthStore.getState().token) {
            useAuthStore.getState().logout();
        }
        return Promise.reject(error);
    }
);

/**
 * Extracts a readable message from any error thrown by an API call.
 * @param error - the caught error
 * @returns the server message, or a generic fallback
 */
export const getErrorMessage = (error: unknown): string => {
    if(axios.isAxiosError(error)) {
        // no response at all = server down or network problem
        if(!error.response) return "Impossible de joindre le server";
        return error.response.data?.message ?? "Une erreur est survenue";
    }
    return "Une erreur est survenue";
};

export default api;
