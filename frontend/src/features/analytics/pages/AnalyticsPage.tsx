import { useQuery } from "@tanstack/react-query";
import {
  BarChart3,
  CalendarDays,
  Clock3,
  MessageSquare,
  Mic2,
  Radio,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { analyticsApi } from "../api/analyticsApi";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../components/ui/Card";
import { Button } from "../../../components/ui/Button";
import { Skeleton } from "../../../components/ui/Feedback";

export const AnalyticsPage = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["analytics"],
    queryFn: analyticsApi.get,
  });
  return (
    <div className="mx-auto max-w-[1500px] space-y-6 p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Analytics</h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Operational trends across conversations and AI performance.
          </p>
        </div>
        <Button variant="outline">
          <CalendarDays className="h-4 w-4" /> Last 7 days
        </Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-28" />
            ))
          : data?.metrics.map((m, i) => {
              const icons = [
                MessageSquare,
                Mic2,
                Clock3,
                Radio,
                BarChart3,
                Radio,
              ];
              const Icon = icons[i];
              return (
                <Card key={m.label}>
                  <CardContent>
                    <Icon className="h-4 w-4 text-[var(--primary)]" />
                    <div className="mt-4 text-xl font-semibold">{m.value}</div>
                    <div className="mt-1 text-xs text-[var(--muted)]">
                      {m.label}
                    </div>
                    <div className="mt-2 text-[11px] font-semibold text-[var(--success)]">
                      {m.delta}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Conversation trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              {isLoading ? (
                <Skeleton className="h-full" />
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data?.trends}>
                    <CartesianGrid
                      stroke="var(--border)"
                      strokeDasharray="3 3"
                    />
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 11, fill: "var(--muted)" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 11, fill: "var(--muted)" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        background: "var(--surface)",
                        border: "1px solid var(--border)",
                        borderRadius: 10,
                      }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="conversations"
                      stroke="var(--primary)"
                      strokeWidth={2}
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="sessions"
                      stroke="var(--info)"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>AI latency</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              {isLoading ? (
                <Skeleton className="h-full" />
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data?.trends}>
                    <CartesianGrid
                      stroke="var(--border)"
                      strokeDasharray="3 3"
                    />
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 11, fill: "var(--muted)" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 11, fill: "var(--muted)" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        background: "var(--surface)",
                        border: "1px solid var(--border)",
                        borderRadius: 10,
                      }}
                    />
                    <Bar
                      dataKey="latency"
                      fill="var(--primary)"
                      radius={[5, 5, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Speaking time & session duration</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-72">
            {isLoading ? (
              <Skeleton className="h-full" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data?.trends}>
                  <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 11, fill: "var(--muted)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "var(--muted)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "var(--surface)",
                      border: "1px solid var(--border)",
                      borderRadius: 10,
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="speaking"
                    stroke="var(--success)"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="duration"
                    stroke="var(--warning)"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
