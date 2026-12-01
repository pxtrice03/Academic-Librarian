import { z } from "zod";

const name = z.string().min(2).max(120);
const email = z.string().max(254);
const password = z.string().min(8).max(72)

// POST /auth/register-establishment: same fields as the sign-up form
export const registerEstablishmentSchema = z.object({
    name,
    type: z.string(),
    city: z.string().min(2).max(120),
    email,
    password
});

// POST /auth/register: a reader joins an establishment, identified by its slug
export const registerReaderSchema = z.object({
    name,
    email,
    password,
    establishment: z.string()
});

// POST /auth/login: no minimum length on login, to avoid revealing the password policy
export const loginSchema = z.object({
    email,
    password: z.string()
});
