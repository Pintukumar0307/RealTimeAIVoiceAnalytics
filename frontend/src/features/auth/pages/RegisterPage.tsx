import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Activity, ArrowRight } from "lucide-react";
import { registerSchema } from "../schemas/authSchemas";
import { authApi } from "../api/authApi";
import { useAuthStore } from "../stores/authStore";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { Alert } from "../../../components/ui/Feedback";
import { Link, useNavigate } from "react-router-dom";
import type { z } from "zod";

type Form=z.infer<typeof registerSchema>;
export const RegisterPage=()=>{const {register,handleSubmit,formState:{errors,isSubmitting}}=useForm<Form>({resolver:zodResolver(registerSchema)});const setSession=useAuthStore(s=>s.setSession);const navigate=useNavigate();const [error,setError]=useState("");const submit=async(v:Form)=>{try{const r=await authApi.register(v);setSession(r.user,r.accessToken);navigate("/dashboard",{replace:true})}catch{setError("Registration failed. Please try again.")}};return <div className="grid min-h-screen lg:grid-cols-[1.05fr_.95fr]"><div className="hidden bg-[#10131a] p-10 text-white lg:block"><div className="flex items-center gap-2 font-bold"><div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#756cf4]"><Activity className="h-5 w-5"/></div>PulseAI</div><div className="mt-32 max-w-xl"><p className="text-sm font-semibold text-[#a8a3ff]">BUILD A BETTER VOICE OPERATION</p><h1 className="mt-4 text-5xl font-semibold tracking-tight">One workspace for live speech and AI analytics.</h1></div></div><div className="flex items-center justify-center p-6 sm:p-10"><div className="w-full max-w-md"><div className="mb-8"><h2 className="text-2xl font-semibold">Create your workspace</h2><p className="mt-1 text-sm text-[var(--muted)]">Start with secure role-aware access.</p></div>{error&&<div className="mb-5"><Alert tone="danger">{error}</Alert></div>}<form onSubmit={handleSubmit(submit)} className="space-y-5"><Input label="Full name" placeholder="Your name" error={errors.name?.message} {...register("name")}/><Input label="Work email" type="email" placeholder="you@company.com" error={errors.email?.message} {...register("email")}/><Input label="Password" type="password" placeholder="At least 8 characters" error={errors.password?.message} {...register("password")}/><Button size="lg" className="w-full" loading={isSubmitting}>Create account <ArrowRight className="h-4 w-4"/></Button></form><p className="mt-6 text-center text-sm text-[var(--muted)]">Already have an account? <Link className="font-semibold text-[var(--primary)]" to="/login">Sign in</Link></p></div></div></div>};
