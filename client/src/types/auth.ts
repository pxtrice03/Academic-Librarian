// Roles of the platform (same values as the server)
export type Role = "reader" | "establishment" | "admin";

export type AuthUser = {
    id: string;
    name: string; // full name
    email: string; // login
    role: Role; // account type
    status: string; // "actif" | "suspendu"
    establishment?: {
        id: string;
        name: string;
        slug: string;
        status: string;
    }; // absent for admin
};

export type AuthResponse = {
    success: true;
    token: string;
    user: AuthUser;
};
