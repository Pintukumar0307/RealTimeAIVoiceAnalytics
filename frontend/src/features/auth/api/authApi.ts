import { api } from "../../../lib/axios/client";
import { env } from "../../../config/env";
import type { Role, User } from "../../../types";

const mockUser: User = { id: "u_1", name: "Pintu Kumar", email: "pintu@example.com", role: "ADMIN", status: "active" };

export const authApi = {
  login: async (payload: { email: string; password: string }) => {
    if (env.useMocks) return { user: mockUser, accessToken: "mock_access_token" };
    return (await api.post<{ user: User; accessToken: string }>("/auth/login", payload)).data;
  },
  register: async (payload: { name: string; email: string; password: string }) => {
    if (env.useMocks) return { user: { ...mockUser, name: payload.name, email: payload.email, role: "USER" as Role }, accessToken: "mock_access_token" };
    return (await api.post<{ user: User; accessToken: string }>("/auth/register", payload)).data;
  },
  me: async () => {
    if (env.useMocks) return mockUser;
    return (await api.get<User>("/auth/me")).data;
  },
  logout: async () => { if (!env.useMocks) await api.post("/auth/logout"); }
};
