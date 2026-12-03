import api from "@libs/api";
import type { AuthResponse } from "@/types/auth";

// Fields of the establishment sign-up form
export type RegisterEstablishmentPayload = {
    name: string;
    type: string;
    city: string;
    email: string;
    password: string;
};

/**
 * POST /api/auth/login
 * @param payload - email and password
 * @returns token and user
 */
export const loginRequest = async (payload: { email: string; password: string }): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>("/auth/login", payload);
    return data;
};

/**
 * POST /api/auth/register-establishment
 * @params payload - fsign-up orm values
 * @returns the confirmation message (the account awaits admin validation)
 */
export const registerEstablishment = async (payload: RegisterEstablishmentPayload): Promise<string> => {
    const { data } = await api.post<{ message: string }>("/auth/register-establishment", payload);
    return data.message;
};
