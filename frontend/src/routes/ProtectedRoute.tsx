import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore } from "../features/auth/stores/authStore";
export const ProtectedRoute=()=>{const token=useAuthStore(s=>s.accessToken);const location=useLocation();return token?<Outlet/>:<Navigate to="/login" replace state={{from:location.pathname}}/>};
