import { useState } from "react";
import { useForm } from "react-hook-form";
import { Eye, EyeOff, ArrowRight, Activity } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../schemas/authSchemas";
import { authApi } from "../api/authApi";
import { useAuthStore } from "../stores/authStore";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { Alert } from "../../../components/ui/Feedback";
import { Link, useLocation, useNavigate } from "react-router-dom";
import type { z } from "zod";

type Form = z.infer<typeof loginSchema>;

export const LoginPage = () => {
  const { register, handleSubmit, formState:{errors,isSubmitting} } = useForm<Form>({resolver:zodResolver(loginSchema)});
  const setSession = useAuthStore(s=>s.setSession);
  const navigate = useNavigate(); const location = useLocation();
  const [show,setShow]=useState(false); const [error,setError]=useState("");
  const onSubmit = async (values:Form) => { try { setError(""); const result=await authApi.login(values); setSession(result.user,result.accessToken); navigate((location.state as {from?:string})?.from ?? "/dashboard",{replace:true}); } catch { setError("Unable to sign in. Check your credentials and try again."); } };
  return <div className="grid min-h-screen lg:grid-cols-[1.05fr_.95fr]">
    <div className="hidden flex-col justify-between bg-[#10131a] p-10 text-white lg:flex">
      <div className="flex items-center gap-2"><div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#756cf4]"><Activity className="h-5 w-5"/></div><span className="font-bold">PulseAI</span></div>
      <div className="max-w-xl"><p className="mb-4 text-sm font-semibold text-[#a8a3ff]">REAL-TIME VOICE INTELLIGENCE</p><h1 className="text-5xl font-semibold tracking-tight">Turn every conversation into operational intelligence.</h1><p className="mt-5 max-w-lg text-lg leading-8 text-white/60">Stream speech, reason over context, and understand voice operations from one enterprise workspace.</p></div>
      <div className="text-xs text-white/40">Secure workspace · Role-aware access · Real-time telemetry</div>
    </div>
    <div className="flex items-center justify-center p-6 sm:p-10"><div className="w-full max-w-md">
      <div className="mb-10 lg:hidden"><div className="flex items-center gap-2 font-bold"><div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--primary)] text-white"><Activity className="h-5 w-5"/></div>PulseAI</div></div>
      <div className="mb-8"><h2 className="text-2xl font-semibold tracking-tight">Welcome back</h2><p className="mt-1 text-sm text-[var(--muted)]">Sign in to your voice intelligence workspace.</p></div>
      {error && <div className="mb-5"><Alert tone="danger">{error}</Alert></div>}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <Input id="email" label="Work email" type="email" autoComplete="email" placeholder="you@company.com" error={errors.email?.message} {...register("email")} />
        <div className="relative"><Input id="password" label="Password" type={show?"text":"password"} autoComplete="current-password" placeholder="••••••••" error={errors.password?.message} {...register("password")} /><button type="button" onClick={()=>setShow(!show)} className="absolute right-3 top-[33px] text-[var(--muted)]" aria-label={show?"Hide password":"Show password"}>{show?<EyeOff className="h-4 w-4"/>:<Eye className="h-4 w-4"/>}</button></div>
        <Button className="w-full" size="lg" loading={isSubmitting}>Sign in <ArrowRight className="h-4 w-4"/></Button>
      </form>
      <p className="mt-6 text-center text-sm text-[var(--muted)]">Don't have an account? <Link className="font-semibold text-[var(--primary)] hover:underline" to="/register">Create one</Link></p>
    </div></div>
  </div>;
};
