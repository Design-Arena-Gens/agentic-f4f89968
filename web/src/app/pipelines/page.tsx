"use client";

import * as React from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  TextField,
  Typography,
  Tooltip,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import SaveIcon from "@mui/icons-material/Save";
import { useAppStore } from "@/lib/store";
import ReactFlow, {
  Background,
  Controls,
  addEdge,
  MiniMap,
  Connection,
  Edge,
  Node,
  useNodesState,
  useEdgesState,
} from "reactflow";
import "reactflow/dist/style.css";

export default function PipelinesPage() {
  const { addPipeline } = useAppStore();
  const [name, setName] = React.useState("New Pipeline");
  const initialNodes: Node[] = [
    { id: "1", position: { x: 100, y: 80 }, data: { label: "Source" }, type: "input" },
    { id: "2", position: { x: 300, y: 80 }, data: { label: "Build" } },
    { id: "3", position: { x: 500, y: 80 }, data: { label: "Deploy" }, type: "output" },
  ];
  const initialEdges: Edge[] = [{ id: "e1-2", source: "1", target: "2" }, { id: "e2-3", source: "2", target: "3" }];

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = React.useCallback((connection: Connection) => setEdges((eds) => addEdge(connection, eds)), [setEdges]);

  const addNode = () => {
    const id = String(nodes.length + 1);
    setNodes((nds) => nds.concat({ id, position: { x: 100 + nds.length * 120, y: 200 }, data: { label: `Step ${id}` } }));
  };

  const onSave = () => {
    addPipeline({ id: Math.random().toString(36).slice(2), name, nodes, edges });
  };

  return (
    <Stack spacing={2}>
      <Typography variant="h5">Deployment Pipelines</Typography>
      <Card>
        <CardContent>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center" sx={{ mb: 2 }}>
            <TextField label="Pipeline name" value={name} onChange={(e) => setName(e.target.value)} inputProps={{ "aria-label": "Pipeline name" }} />
            <Tooltip title="Add a new step">
              <Button variant="outlined" startIcon={<AddIcon />} onClick={addNode} aria-label="Add step">
                Add Step
              </Button>
            </Tooltip>
            <Tooltip title="Save pipeline">
              <Button variant="contained" startIcon={<SaveIcon />} onClick={onSave} aria-label="Save pipeline">
                Save
              </Button>
            </Tooltip>
          </Stack>
          <Box sx={{ height: 480, border: 1, borderColor: "divider", borderRadius: 1 }} aria-label="Pipeline builder canvas">
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              fitView
            >
              <Background />
              <MiniMap />
              <Controls />
            </ReactFlow>
          </Box>
        </CardContent>
      </Card>
    </Stack>
  );
}
