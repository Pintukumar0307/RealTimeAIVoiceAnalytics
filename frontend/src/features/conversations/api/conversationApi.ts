import { env } from "../../../config/env";
import { api } from "../../../lib/axios/client";
import type { Conversation, TranscriptMessage } from "../../../types";

const conversations: Conversation[] = [
  {id:"c_1",title:"Customer onboarding review",date:"Aug 12, 2026 · 18:42",duration:"12m 08s",status:"completed",participants:2,summary:"Onboarding workflow and product configuration.",latency:392},
  {id:"c_2",title:"Support escalation",date:"Aug 12, 2026 · 17:19",duration:"08m 44s",status:"completed",participants:3,summary:"Escalation regarding a delayed integration.",latency:455},
  {id:"c_3",title:"Voice agent QA session",date:"Aug 12, 2026 · 16:03",duration:"21m 32s",status:"active",participants:2,summary:"Live evaluation of AI response quality.",latency:401},
  {id:"c_4",title:"Renewal discovery call",date:"Aug 11, 2026 · 15:10",duration:"31m 18s",status:"completed",participants:4,summary:"Renewal timing, adoption and commercial requirements.",latency:372},
  {id:"c_5",title:"Technical integration review",date:"Aug 11, 2026 · 11:48",duration:"17m 51s",status:"completed",participants:3,summary:"Streaming integration and deployment planning.",latency:429}
];

const transcript: TranscriptMessage[] = [
  {id:"m1",speaker:"user",text:"Let's review the current onboarding flow and where customers are dropping off.",timestamp:"00:04",final:true},
  {id:"m2",speaker:"ai",text:"The largest friction appears after workspace provisioning. I can surface the top related conversations and their themes.",timestamp:"00:12",final:true},
  {id:"m3",speaker:"user",text:"Good. Focus on the last seven days.",timestamp:"00:20",final:true},
  {id:"m4",speaker:"ai",text:"Understood. I found 38 conversations with provisioning-related friction and an average resolution time of 6 minutes.",timestamp:"00:28",final:true}
];

export const conversationApi = {
  list: async () => env.useMocks ? conversations : (await api.get<Conversation[]>("/conversations")).data,
  get: async (id: string) => env.useMocks ? conversations.find(x=>x.id===id) ?? conversations[0] : (await api.get<Conversation>(`/conversations/${id}`)).data,
  transcript: async (id: string) => env.useMocks ? transcript : (await api.get<TranscriptMessage[]>(`/conversations/${id}/transcript`)).data
};
