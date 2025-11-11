"use client";

import * as React from "react";
import { Box, Button, Card, CardContent, Stack, Table, TableBody, TableCell, TableHead, TableRow, TextField, Typography } from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import DeleteIcon from "@mui/icons-material/Delete";
import { useAppStore } from "@/lib/store";
import { enqueueSnackbar } from "notistack";

export default function RegistryPage() {
  const { images, addImage, removeImage, creds, setCreds } = useAppStore();
  const [form, setForm] = React.useState({
    registryUrl: creds?.registryUrl ?? "https://registry.example.com",
    username: creds?.username ?? "",
    password: creds?.password ?? "",
  });

  const saveCreds = () => {
    setCreds(form);
    enqueueSnackbar("Credentials saved", { variant: "success" });
  };

  const addSampleImage = () => {
    addImage({ id: Math.random().toString(36).slice(2), name: "service", tag: `v${Math.floor(Math.random() * 10)}.${Math.floor(Math.random() * 10)}.${Math.floor(Math.random() * 10)}`, sizeMB: 100 + Math.floor(Math.random() * 200) });
  };

  return (
    <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" } }}>
      <Box>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>Registry Credentials</Typography>
            <Stack spacing={2}>
              <TextField label="Registry URL" value={form.registryUrl} onChange={(e) => setForm({ ...form, registryUrl: e.target.value })} />
              <TextField label="Username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
              <TextField label="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
              <Button startIcon={<SaveIcon />} variant="contained" onClick={saveCreds} aria-label="Save credentials">Save</Button>
            </Stack>
          </CardContent>
        </Card>
      </Box>
      <Box>
        <Card>
          <CardContent>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
              <Typography variant="h6">Images</Typography>
              <Button onClick={addSampleImage} variant="outlined">Add Sample</Button>
            </Stack>
            <Table size="small" aria-label="images table">
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Tag</TableCell>
                  <TableCell>Size (MB)</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {images.map((img) => (
                  <TableRow key={img.id} hover>
                    <TableCell>{img.name}</TableCell>
                    <TableCell>{img.tag}</TableCell>
                    <TableCell>{img.sizeMB}</TableCell>
                    <TableCell align="right">
                      <Button size="small" color="error" startIcon={<DeleteIcon />} onClick={() => removeImage(img.id)}>Remove</Button>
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
