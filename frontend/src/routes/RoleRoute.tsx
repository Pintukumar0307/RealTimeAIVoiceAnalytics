import { Navigate, Outlet } from "react-router-dom";
import type { Role } from "../types";
import { useAuthStore } from "../features/auth/stores/authStore";
export const RoleRoute=({roles}:{roles:Role[]})=>{const role=useAuthStore(s=>s.user?.role);return role&&roles.includes(role)?<Outlet/>:<Navigate to="/dashboard" replace/>};
