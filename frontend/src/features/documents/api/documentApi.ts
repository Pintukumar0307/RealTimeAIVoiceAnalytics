import { env } from "../../../config/env";
import { api } from "../../../lib/axios/client";
import type { DocumentItem } from "../../../types";

let docs: DocumentItem[] = [
  {id:"d1",name:"Product Knowledge Base.pdf",size:"18.4 MB",type:"PDF",status:"COMPLETED",progress:100,updatedAt:"Today, 17:42"},
  {id:"d2",name:"Support Playbook.docx",size:"2.8 MB",type:"DOCX",status:"PROCESSING",progress:68,updatedAt:"Today, 17:35"},
  {id:"d3",name:"FAQ Corpus.csv",size:"640 KB",type:"CSV",status:"COMPLETED",progress:100,updatedAt:"Yesterday, 20:18"}
];

export const documentApi = {
  list: async () => env.useMocks ? docs : (await api.get<DocumentItem[]>("/documents")).data,
  upload: async (file: File) => {
    if (!env.useMocks) {
      const body = new FormData(); body.append("file", file);
      return (await api.post<DocumentItem>("/documents", body, { headers: { "Content-Type": "multipart/form-data" } })).data;
    }
    const ext = file.name.split(".").pop()?.toUpperCase();
    const item: DocumentItem = {id: crypto.randomUUID(),name:file.name,size:`${(file.size/1024/1024).toFixed(1)} MB`,type:(ext === "DOCX" ? "DOCX" : ext === "CSV" ? "CSV" : ext === "TXT" ? "TXT" : "PDF"),status:"PROCESSING",progress:8,updatedAt:"Just now"};
    docs = [item,...docs]; return item;
  },
  remove: async (id: string) => { if (!env.useMocks) await api.delete(`/documents/${id}`); docs = docs.filter(d=>d.id!==id); }
};
