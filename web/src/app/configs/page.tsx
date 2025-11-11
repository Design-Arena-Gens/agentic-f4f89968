"use client";

import * as React from "react";
import {
  Button,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
  Tooltip,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import SyncIcon from "@mui/icons-material/Sync";
import DeleteIcon from "@mui/icons-material/Delete";
import { useAppStore, GitRepo } from "@/lib/store";
import { enqueueSnackbar } from "notistack";

export default function ConfigsPage() {
  const { repos, addRepo, updateRepo, removeRepo } = useAppStore();
  const [open, setOpen] = React.useState(false);
  const [form, setForm] = React.useState<Pick<GitRepo, "name" | "url" | "branch">>({ name: "", url: "", branch: "main" });

  const onAdd = () => {
    if (!form.name || !form.url) {
      enqueueSnackbar("Name and URL required", { variant: "warning" });
      return;
    }
    addRepo({ id: Math.random().toString(36).slice(2), ...form, lastSync: new Date().toISOString(), status: "synced" });
    setOpen(false);
    setForm({ name: "", url: "", branch: "main" });
    enqueueSnackbar("Repository added", { variant: "success" });
  };

  const onSync = async (id: string) => {
    updateRepo(id, { status: "synced", lastSync: new Date().toISOString() });
    enqueueSnackbar("Sync triggered", { variant: "info" });
  };

  return (
    <Stack spacing={2}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h5">Configuration Management (GitOps)</Typography>
        <Tooltip title="Add repo">
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpen(true)}>
            Add Repo
          </Button>
        </Tooltip>
      </Stack>
      <Card>
        <CardContent>
          <Table size="small" aria-label="repos table">
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>URL</TableCell>
                <TableCell>Branch</TableCell>
                <TableCell>Last Sync</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {repos.map((r) => (
                <TableRow key={r.id} hover>
                  <TableCell>{r.name}</TableCell>
                  <TableCell><a href={r.url} target="_blank" rel="noreferrer">{r.url}</a></TableCell>
                  <TableCell>{r.branch}</TableCell>
                  <TableCell>{new Date(r.lastSync).toLocaleString()}</TableCell>
                  <TableCell>
                    <Chip size="small" label={r.status} color={r.status === "synced" ? "success" : r.status === "drifted" ? "warning" : "error"} />
                  </TableCell>
                  <TableCell align="right">
                    <Tooltip title="Sync now">
                      <Button size="small" startIcon={<SyncIcon />} onClick={() => onSync(r.id)}>Sync</Button>
                    </Tooltip>
                    <Tooltip title="Remove repo">
                      <Button size="small" color="error" startIcon={<DeleteIcon />} onClick={() => removeRepo(r.id)}>Remove</Button>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={open} onClose={() => setOpen(false)} aria-labelledby="add-repo-title">
        <DialogTitle id="add-repo-title">Add Repository</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoFocus />
            <TextField label="URL" value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} />
            <TextField label="Branch" value={form.branch} onChange={(e) => setForm({ ...form, branch: e.target.value })} />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={onAdd}>Add</Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}
