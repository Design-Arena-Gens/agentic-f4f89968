"use client";

import * as React from "react";
import { Card, CardContent, Typography, Chip, LinearProgress, Table, TableBody, TableCell, TableHead, TableRow, Tooltip, Box } from "@mui/material";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip as ReTooltip } from "recharts";
import { useAppStore } from "@/lib/store";

export default function Home() {
  const clusters = useAppStore((s) => s.clusters);
  const apps = useAppStore((s) => s.apps);

  const totalCpu = Math.round(
    clusters.reduce((acc, c) => acc + c.cpuUsage, 0) / Math.max(1, clusters.length)
  );
  const totalMem = Math.round(
    clusters.reduce((acc, c) => acc + c.memoryUsage, 0) / Math.max(1, clusters.length)
  );
  const totalStorage = Math.round(
    clusters.reduce((acc, c) => acc + c.storageUsage, 0) / Math.max(1, clusters.length)
  );

  const healthData = [
    { name: "Healthy", value: clusters.filter((c) => c.status === "healthy").length },
    { name: "Degraded", value: clusters.filter((c) => c.status === "degraded").length },
    { name: "Down", value: clusters.filter((c) => c.status === "down").length },
  ];
  const COLORS = ["#4caf50", "#ff9800", "#f44336"];

  return (
    <Box aria-label="Dashboard overview" sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" } }}>
      <Box>
        <Card aria-label="Cluster health">
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Cluster Health
            </Typography>
            <Box sx={{ height: 200 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={healthData} dataKey="value" nameKey="name" outerRadius={70} aria-label="Health pie chart">
                    {healthData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <ReTooltip />
                </PieChart>
              </ResponsiveContainer>
            </Box>
            <Box sx={{ display: "flex", gap: 1 }}>
              <Chip label={`Healthy: ${healthData[0].value}`} color="success" />
              <Chip label={`Degraded: ${healthData[1].value}`} color="warning" />
              <Chip label={`Down: ${healthData[2].value}`} color="error" />
            </Box>
          </CardContent>
        </Card>
      </Box>

      <Box>
        <Card aria-label="Resource utilization">
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Resource Utilization
            </Typography>
            <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", md: "1fr 1fr 1fr" } }}>
              <Box>
                <Tooltip title={`${totalCpu}% average CPU across clusters`}>
                  <div>
                    <Typography variant="body2">CPU</Typography>
                    <LinearProgress variant="determinate" value={totalCpu} aria-label="CPU usage" />
                    <Typography variant="caption">{totalCpu}%</Typography>
                  </div>
                </Tooltip>
              </Box>
              <Box>
                <Tooltip title={`${totalMem}% average Memory across clusters`}>
                  <div>
                    <Typography variant="body2">Memory</Typography>
                    <LinearProgress color="secondary" variant="determinate" value={totalMem} aria-label="Memory usage" />
                    <Typography variant="caption">{totalMem}%</Typography>
                  </div>
                </Tooltip>
              </Box>
              <Box>
                <Tooltip title={`${totalStorage}% average Storage across clusters`}>
                  <div>
                    <Typography variant="body2">Storage</Typography>
                    <LinearProgress color="inherit" variant="determinate" value={totalStorage} aria-label="Storage usage" />
                    <Typography variant="caption">{totalStorage}%</Typography>
                  </div>
                </Tooltip>
              </Box>
            </Box>

            <Box sx={{ height: 220, mt: 2 }}>
              <ResponsiveContainer>
                <BarChart data={clusters.map((c) => ({ name: c.name, cpu: c.cpuUsage, mem: c.memoryUsage }))}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <ReTooltip />
                  <Bar dataKey="cpu" fill="#3f51b5" name="CPU %" />
                  <Bar dataKey="mem" fill="#9fa8da" name="Memory %" />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </CardContent>
        </Card>
      </Box>

      <Box sx={{ gridColumn: { md: "1 / span 2" } }}>
        <Card aria-label="Deployed applications">
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Deployed Applications
            </Typography>
            <Table size="small" aria-label="applications table">
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Namespace</TableCell>
                  <TableCell>Replicas</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {apps.map((a) => (
                  <TableRow key={a.id} hover role="row">
                    <TableCell>{a.name}</TableCell>
                    <TableCell>{a.namespace}</TableCell>
                    <TableCell>{a.replicas}</TableCell>
                    <TableCell>
                      <Chip
                        size="small"
                        label={a.status}
                        color={a.status === "running" ? "success" : a.status === "pending" ? "warning" : "error"}
                        aria-label={`status ${a.status}`}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
