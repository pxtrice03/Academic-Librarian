import {
    Navigate,
    Outlet,
    useLocation,
    useParams
} from "react-router";
import useAuthStore  from "@stores/useAuthStore";
import { getHomePath } from "@/libs/auth";
import type { Role } from "@/types/auth";

type ProtectedRouteProps = {
    allowedRoles: Role[];
};

/**
 * Layout route that only lets the allowed roles though
 * - visitor: sent to /connexion
 * - wrong role: sent to their own space
 * - establihment an another establishment's /e/:slug: sent to their own space
 * @param props - roles allowed on the wrapped routes
 * @returns the child routes, or a redirect
 */
const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {
    const user = useAuthStore((s) => s.user); // curent user
    const location = useLocation(); // where the user wanted to go
    const { slug } = useParams(); // present only on /e/:slug routes

    if(!user) return <Navigate to="/connexion" replace state={{ from: location }} />; //not logged in
    if(!allowedRoles.includes(user.role)) return <Navigate to={getHomePath(user)} replace />; // wrong space
    if(slug && user.establishment?.slug !== slug) return <Navigate to={getHomePath(user)} />; // someone else's rstablishment

    return <Outlet />; // authorised: render the wrapped routes
};

export default ProtectedRoute;
