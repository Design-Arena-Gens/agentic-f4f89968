"use client";

import * as React from "react";
import { Box, Card, CardContent, Chip, Stack, TextField, Typography, List, ListItem, ListItemText } from "@mui/material";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip as ReTooltip } from "recharts";

function useLiveSeries() {
  const [data, setData] = React.useState<{ t: string; cpu: number; mem: number }[]>([]);
  React.useEffect(() => {
    const id = setInterval(() => {
      setData((prev) => {
        const next = prev.slice(-29);
        const now = new Date();
        next.push({ t: now.toLocaleTimeString(), cpu: 30 + Math.random() * 60, mem: 20 + Math.random() * 70 });
        return next;
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return data;
}

export default function MonitoringPage() {
  const data = useLiveSeries();
  const [filter, setFilter] = React.useState("");
  const [logs, setLogs] = React.useState<string[]>([]);

  React.useEffect(() => {
    const id = setInterval(() => {
      const levels = ["INFO", "WARN", "ERROR"] as const;
      const level = levels[Math.floor(Math.random() * levels.length)];
      const line = `${new Date().toISOString()} ${level} component=api msg="heartbeat"`; 
      setLogs((l) => [...l.slice(-200), line]);
    }, 800);
    return () => clearInterval(id);
  }, []);

  const filteredLogs = logs.filter((l) => l.toLowerCase().includes(filter.toLowerCase()));

  const alerts = [
    { id: "al1", severity: "warning", message: "High CPU on staging cluster" },
    { id: "al2", severity: "error", message: "Pod crashloop in payments" },
  ];

  return (
    <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" } }}>
      <Box>
        <Card aria-label="Real-time metrics">
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Real-time Metrics
            </Typography>
            <Box sx={{ height: 320 }}>
              <ResponsiveContainer>
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="t" hide />
                  <YAxis domain={[0, 100]} />
                  <ReTooltip />
                  <Line type="monotone" dataKey="cpu" stroke="#3f51b5" name="CPU %" dot={false} />
                  <Line type="monotone" dataKey="mem" stroke="#9fa8da" name="Mem %" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </CardContent>
        </Card>
      </Box>
      <Box>
        <Card aria-label="Active alerts">
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Alerts
            </Typography>
            <List>
              {alerts.map((a) => (
                <ListItem key={a.id} divider>
                  <ListItemText primary={a.message} secondary={a.severity.toUpperCase()} />
                  <Chip size="small" label={a.severity} color={a.severity === "error" ? "error" : a.severity === "warning" ? "warning" : "default"} />
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>
      </Box>
      <Box sx={{ gridColumn: { md: "1 / span 2" } }}>
        <Card aria-label="Log aggregation">
          <CardContent>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} sx={{ mb: 1 }}>
              <Typography variant="h6" sx={{ flexGrow: 1 }}>Logs</Typography>
              <TextField label="Filter logs" placeholder="Search" value={filter} onChange={(e) => setFilter(e.target.value)} inputProps={{ "aria-label": "Filter logs" }} />
            </Stack>
            <Box role="log" aria-live="polite" sx={{ height: 240, overflow: "auto", p: 1, bgcolor: "grey.50", borderRadius: 1, border: 1, borderColor: "divider", fontFamily: "monospace", fontSize: 12 }}>
              {filteredLogs.map((l, idx) => (
                <div key={idx}>{l}</div>
              ))}
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
