import { env } from "../../../config/env";
import { api } from "../../../lib/axios/client";

export interface AnalyticsData {
  metrics: { label:string; value:string; delta:string }[];
  trends: { date:string; conversations:number; duration:number; latency:number; speaking:number; sessions:number }[];
}
const trends = ["Aug 06","Aug 07","Aug 08","Aug 09","Aug 10","Aug 11","Aug 12"].map((date,i)=>({date,conversations:[182,214,201,246,268,301,284][i],duration:[14,16,13,18,17,19,16][i],latency:[468,452,431,444,419,402,418][i],speaking:[32,38,35,44,48,51,48][i],sessions:[8,11,10,14,13,16,12][i]}));
const data: AnalyticsData = { metrics:[{label:"Conversation Count",value:"1,696",delta:"+14.8%"},{label:"Speaking Time",value:"48h 12m",delta:"+6.1%"},{label:"Avg Session Duration",value:"16m 24s",delta:"+3.4%"},{label:"AI Latency",value:"418ms",delta:"-9.2%"},{label:"Transcript Volume",value:"2.8M",delta:"+18.1%"},{label:"Active Sessions",value:"12",delta:"+8.0%"}], trends };
export const analyticsApi = { get: async () => env.useMocks ? data : (await api.get<AnalyticsData>("/analytics")).data };
