"use client";

import * as React from "react";
import {
  Button,
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  MenuItem,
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
import DeleteIcon from "@mui/icons-material/Delete";
import { useAppStore, User } from "@/lib/store";
import { enqueueSnackbar } from "notistack";

export default function RbacPage() {
  const { users, addUser, updateUser, removeUser } = useAppStore();
  const [open, setOpen] = React.useState(false);
  const [form, setForm] = React.useState<Pick<User, "name" | "email" | "role">>({ name: "", email: "", role: "viewer" });

  const onAdd = () => {
    if (!form.name || !form.email) {
      enqueueSnackbar("Name and email required", { variant: "warning" });
      return;
    }
    addUser({ id: Math.random().toString(36).slice(2), ...form });
    setOpen(false);
    setForm({ name: "", email: "", role: "viewer" });
    enqueueSnackbar("User added", { variant: "success" });
  };

  return (
    <Stack spacing={2}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h5">Role-Based Access Control</Typography>
        <Tooltip title="Add user">
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpen(true)}>
            Add User
          </Button>
        </Tooltip>
      </Stack>
      <Card>
        <CardContent>
          <Table size="small" aria-label="users table">
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Role</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((u) => (
                <TableRow key={u.id} hover>
                  <TableCell>{u.name}</TableCell>
                  <TableCell>{u.email}</TableCell>
                  <TableCell>
                    <TextField
                      select
                      size="small"
                      value={u.role}
                      onChange={(e) => updateUser(u.id, { role: e.target.value as User["role"] })}
                      aria-label={`role for ${u.name}`}
                    >
                      <MenuItem value="admin">Admin</MenuItem>
                      <MenuItem value="operator">Operator</MenuItem>
                      <MenuItem value="viewer">Viewer</MenuItem>
                    </TextField>
                  </TableCell>
                  <TableCell align="right">
                    <Tooltip title="Remove user">
                      <IconButton color="error" aria-label={`Remove ${u.name}`} onClick={() => removeUser(u.id)}>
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

      <Dialog open={open} onClose={() => setOpen(false)} aria-labelledby="add-user-title">
        <DialogTitle id="add-user-title">Add User</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoFocus />
            <TextField label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <TextField label="Role" select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as User["role"] })}>
              <MenuItem value="admin">Admin</MenuItem>
              <MenuItem value="operator">Operator</MenuItem>
              <MenuItem value="viewer">Viewer</MenuItem>
            </TextField>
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
