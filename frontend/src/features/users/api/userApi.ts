import { env } from "../../../config/env";
import { api } from "../../../lib/axios/client";
import type { Role, User } from "../../../types";

let users: User[] = [
 {id:"u1",name:"Pintu Kumar",email:"pintu@example.com",role:"ADMIN",status:"active"},
 {id:"u2",name:"Ananya Rao",email:"ananya@example.com",role:"MANAGER",status:"active"},
 {id:"u3",name:"Rahul Singh",email:"rahul@example.com",role:"ANALYST",status:"active"},
 {id:"u4",name:"Maya Chen",email:"maya@example.com",role:"USER",status:"invited"}
];
export const userApi = {
 list: async () => env.useMocks ? users : (await api.get<User[]>("/admin/users")).data,
 updateRole: async (id:string,role:Role) => { if(!env.useMocks) await api.patch(`/admin/users/${id}`,{role}); users=users.map(u=>u.id===id?{...u,role}:u); },
 remove: async (id:string) => { if(!env.useMocks) await api.delete(`/admin/users/${id}`); users=users.filter(u=>u.id!==id); }
};
