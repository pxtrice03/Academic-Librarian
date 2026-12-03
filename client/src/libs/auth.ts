import type { AuthUser } from "@/types/auth";

/**
 * Landing page of the user, depending on the role.
 * Used after login, by the NavBar and by ProtectedRoute redirects
 * @param user - the logged-in user
 * @returns the URL of their space
 */
export const getHomePath = (user: AuthUser): string => {
    if(user.role === "admin") return "/admin"; // separate admin platform
    if(user.role === "establishment") return user.establishment ? `/e/${user.establishment.slug}` : "/"; // own establishment space
    return "/s"; // readers' space
};
