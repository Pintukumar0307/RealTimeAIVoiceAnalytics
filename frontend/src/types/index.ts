export type Role = "ADMIN" | "MANAGER" | "ANALYST" | "USER";
export type SessionStatus = "IDLE" | "CONNECTING" | "READY" | "RECORDING" | "RECONNECTING" | "STOPPING" | "COMPLETED" | "ERROR";
export type ProcessingStatus = "UPLOADING" | "PROCESSING" | "COMPLETED" | "FAILED";
export type HealthStatus = "Operational" | "Degraded" | "Offline";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  status: "active" | "invited" | "suspended";
}

export interface Conversation {
  id: string;
  title: string;
  date: string;
  duration: string;
  status: "completed" | "active" | "failed";
  participants: number;
  summary: string;
  latency: number;
}

export interface DocumentItem {
  id: string;
  name: string;
  size: string;
  type: "PDF" | "DOCX" | "TXT" | "CSV";
  status: ProcessingStatus;
  progress: number;
  updatedAt: string;
}

export interface TranscriptMessage {
  id: string;
  speaker: "user" | "ai";
  text: string;
  timestamp: string;
  final: boolean;
}

export interface Metric {
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down" | "flat";
}
