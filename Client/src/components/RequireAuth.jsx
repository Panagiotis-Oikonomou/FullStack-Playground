import { useLocation, Outlet, Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const RequireAuth = () => {
    const { auth } = useAuth();
    const location = useLocation();

    return (
        auth?.usr
            ? <Outlet />
            : <Navigate to="/sign-in" state={{ from: location }} replace />
    )
}

export default RequireAuth;