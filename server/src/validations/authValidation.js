import { z } from "zod";

const name = z.string().trim().min(2).max(120).require();
const email = z.string().trim().max(254).require();
const password = z.string().min(8).max(72).require();

// POST /auth/register-establishment: same fields as the sign-up form
export const registerEstablishmentSchema = z.object({
    name,
    type: z.string().valid("ecole", "universite").require(),
    city: z.string().trim().min(2).max(120).require(),
    email,
    password
});

// POST /auth/register: a reader joins an establishment, identified by its slug
export const registerReaderSchema = z.object({
    name,
    email,
    password,
    establishment: z.string().trim().lowercase().require(), // slug of the establishment
});

// POST /auth/login: no minimum length on login, to avoid revealing the password policy
export const loginSchema = z.object({
    email,
    password: z.string().require()
});
