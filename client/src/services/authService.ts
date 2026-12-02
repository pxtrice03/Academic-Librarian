export type RegisterReaderPayload = {
    name: string;
    email: string;
    password: string;
    establishment: string;
};

/**
 * POST /api/auth/register: creates a reader and logs them in
 * @params payload - form values; `establishment` is the slug
 * @returns token and user
 */
export const registerReader = async (payload: RegisterReaderPayload): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>("/auth/register", payload);
    return data;
};
