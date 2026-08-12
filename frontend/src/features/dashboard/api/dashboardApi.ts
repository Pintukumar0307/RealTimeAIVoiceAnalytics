import { env } from "../../../config/env";
import { api } from "../../../lib/axios/client";
import type { Conversation, HealthStatus, Metric } from "../../../types";

export interface DashboardData { metrics: Metric[]; activity: { date: string; conversations: number; latency: number }[]; recent: Conversation[]; health: { name: string; status: HealthStatus }[]; }

const data: DashboardData = {
  metrics: [
    { label: "Active Sessions", value: "12", delta: "+18.4%", trend: "up" },
    { label: "Conversations Today", value: "284", delta: "+12.8%", trend: "up" },
    { label: "Average AI Latency", value: "418ms", delta: "-9.2%", trend: "down" },
    { label: "Total Speaking Time", value: "48h 12m", delta: "+6.1%", trend: "up" }
  ],
  activity: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((date,i)=>({date, conversations:[82,106,94,138,121,156,142][i], latency:[490,462,438,451,405,392,418][i]})),
  recent: [
    {id:"c_1",title:"Customer onboarding review",date:"Today, 18:42",duration:"12m 08s",status:"completed",participants:2,summary:"Onboarding workflow and product configuration.",latency:392},
    {id:"c_2",title:"Support escalation",date:"Today, 17:19",duration:"08m 44s",status:"completed",participants:3,summary:"Escalation regarding a delayed integration.",latency:455},
    {id:"c_3",title:"Voice agent QA session",date:"Today, 16:03",duration:"21m 32s",status:"active",participants:2,summary:"Live evaluation of AI response quality.",latency:401}
  ],
  health: [
    {name:"API",status:"Operational"},{name:"Streaming",status:"Operational"},{name:"Speech",status:"Operational"},{name:"AI",status:"Degraded"},{name:"Database",status:"Operational"}
  ]
};

export const dashboardApi = {
  get: async () => env.useMocks ? data : (await api.get<DashboardData>("/dashboard")).data
};
