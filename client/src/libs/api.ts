import axios from "axios";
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

export default api;
