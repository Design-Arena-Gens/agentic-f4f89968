"use client";

import * as React from "react";
import { Box, Button, Card, CardContent, Chip, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Stack, Table, TableBody, TableCell, TableHead, TableRow, TextField, Tooltip, Typography, CircularProgress } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import SystemUpdateAltIcon from "@mui/icons-material/SystemUpdateAlt";
import AutoGraphIcon from "@mui/icons-material/AutoGraph";
import { useAppStore, Cluster } from "@/lib/store";
import { enqueueSnackbar } from "notistack";

export default function ClustersPage() {
  const { clusters, addCluster, updateCluster, removeCluster } = useAppStore();

  const [addOpen, setAddOpen] = React.useState(false);
  const [confirmId, setConfirmId] = React.useState<string | null>(null);
  const [scaleId, setScaleId] = React.useState<string | null>(null);
  const [upgradeId, setUpgradeId] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);

  const [newCluster, setNewCluster] = React.useState<Pick<Cluster, "name" | "version" | "nodes">>({
    name: "",
    version: "1.30.2",
    nodes: 3,
  });
  const [scaleNodes, setScaleNodes] = React.useState(3);
  const [newVersion, setNewVersion] = React.useState("1.30.2");

  const onAdd = () => {
    if (!newCluster.name) {
      enqueueSnackbar("Cluster name is required", { variant: "warning" });
      return;
    }
    const c: Cluster = {
      id: Math.random().toString(36).slice(2),
      name: newCluster.name,
      version: newCluster.version,
      nodes: newCluster.nodes,
      status: "healthy",
      cpuUsage: 10 + Math.round(Math.random() * 40),
      memoryUsage: 10 + Math.round(Math.random() * 40),
      storageUsage: 10 + Math.round(Math.random() * 40),
    };
    addCluster(c);
    setAddOpen(false);
    setNewCluster({ name: "", version: "1.30.2", nodes: 3 });
    enqueueSnackbar("Cluster added", { variant: "success" });
  };

  const simulateAsync = async (fn: () => void) => {
    setBusy(true);
    await new Promise((r) => setTimeout(r, 1200));
    fn();
    setBusy(false);
  };

  return (
    <Stack spacing={2}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h5">Clusters</Typography>
        <Tooltip title="Add cluster">
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => setAddOpen(true)} aria-label="Add cluster">
            Add Cluster
          </Button>
        </Tooltip>
      </Stack>

      <Card>
        <CardContent>
          <Table size="small" aria-label="clusters table">
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Version</TableCell>
                  <TableCell>Nodes</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>CPU</TableCell>
                  <TableCell>Memory</TableCell>
                  <TableCell>Storage</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {clusters.map((c) => (
                  <TableRow key={c.id} hover>
                    <TableCell>{c.name}</TableCell>
                    <TableCell>{c.version}</TableCell>
                    <TableCell>{c.nodes}</TableCell>
                    <TableCell>
                      <Chip size="small" label={c.status} color={c.status === "healthy" ? "success" : c.status === "degraded" ? "warning" : "error"} />
                    </TableCell>
                    <TableCell>{c.cpuUsage}%</TableCell>
                    <TableCell>{c.memoryUsage}%</TableCell>
                    <TableCell>{c.storageUsage}%</TableCell>
                    <TableCell align="right">
                      <Tooltip title="Scale nodes">
                        <IconButton aria-label={`Scale ${c.name}`} onClick={() => { setScaleId(c.id); setScaleNodes(c.nodes); }}>
                          <AutoGraphIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Upgrade version">
                        <IconButton aria-label={`Upgrade ${c.name}`} onClick={() => { setUpgradeId(c.id); setNewVersion(c.version); }}>
                          <SystemUpdateAltIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete cluster">
                        <IconButton color="error" aria-label={`Delete ${c.name}`} onClick={() => setConfirmId(c.id)}>
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Add cluster dialog */}
      <Dialog open={addOpen} onClose={() => setAddOpen(false)} aria-labelledby="add-cluster-title">
        <DialogTitle id="add-cluster-title">Add Cluster</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField label="Name" value={newCluster.name} onChange={(e) => setNewCluster({ ...newCluster, name: e.target.value })} autoFocus />
            <TextField label="Version" value={newCluster.version} onChange={(e) => setNewCluster({ ...newCluster, version: e.target.value })} />
            <TextField label="Nodes" type="number" value={newCluster.nodes} onChange={(e) => setNewCluster({ ...newCluster, nodes: Number(e.target.value) })} />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAddOpen(false)}>Cancel</Button>
          <Button onClick={onAdd} variant="contained">Add</Button>
        </DialogActions>
      </Dialog>

      {/* Delete confirm */}
      <Dialog open={!!confirmId} onClose={() => setConfirmId(null)} aria-labelledby="delete-cluster-title">
        <DialogTitle id="delete-cluster-title">Delete Cluster</DialogTitle>
        <DialogContent>Are you sure you want to delete this cluster?</DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmId(null)}>Cancel</Button>
          <Button color="error" onClick={() => {
            if (!confirmId) return;
            simulateAsync(() => {
              removeCluster(confirmId);
              enqueueSnackbar("Cluster deleted", { variant: "info" });
              setConfirmId(null);
            });
          }} variant="contained">
            {busy ? <CircularProgress size={18} /> : "Delete"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Scale dialog */}
      <Dialog open={!!scaleId} onClose={() => setScaleId(null)} aria-labelledby="scale-cluster-title">
        <DialogTitle id="scale-cluster-title">Scale Cluster</DialogTitle>
        <DialogContent>
          <TextField label="Nodes" type="number" value={scaleNodes} onChange={(e) => setScaleNodes(Number(e.target.value))} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setScaleId(null)}>Cancel</Button>
          <Button variant="contained" onClick={() => {
            const id = scaleId!;
            simulateAsync(() => {
              updateCluster(id, { nodes: scaleNodes });
              enqueueSnackbar("Cluster scaled", { variant: "success" });
              setScaleId(null);
            });
          }}>
            {busy ? <CircularProgress size={18} /> : "Apply"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Upgrade dialog */}
      <Dialog open={!!upgradeId} onClose={() => setUpgradeId(null)} aria-labelledby="upgrade-cluster-title">
        <DialogTitle id="upgrade-cluster-title">Upgrade Cluster</DialogTitle>
        <DialogContent>
          <TextField label="Version" value={newVersion} onChange={(e) => setNewVersion(e.target.value)} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setUpgradeId(null)}>Cancel</Button>
          <Button variant="contained" onClick={() => {
            const id = upgradeId!;
            simulateAsync(() => {
              updateCluster(id, { version: newVersion, status: "healthy" });
              enqueueSnackbar("Cluster upgraded", { variant: "success" });
              setUpgradeId(null);
            });
          }}>
            {busy ? <CircularProgress size={18} /> : "Upgrade"}
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}
