"use client";

import * as React from "react";
import { Card, CardContent, Typography, Stack, Link } from "@mui/material";

export default function DocsPage() {
  return (
    <Stack spacing={2}>
      <Typography variant="h5">Documentation & Support</Typography>
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>Getting Started</Typography>
          <Typography paragraph>
            - Use the Dashboard to view cluster health and resources.
            - Manage clusters in the Clusters section (add, scale, upgrade).
            - Build deployment workflows in Pipelines.
            - Monitor metrics and logs in Monitoring.
            - Manage users and permissions in RBAC.
            - Configure GitOps repositories in Configs.
            - Manage container images in Registry.
          </Typography>
          <Typography variant="h6" gutterBottom>Integrations</Typography>
          <Typography paragraph>
            This demo UI is designed to integrate with Prometheus, Alertmanager, Elasticsearch, and container registries via API adapters.
          </Typography>
          <Typography variant="h6" gutterBottom>Accessibility</Typography>
          <Typography paragraph>
            The UI follows WCAG principles including keyboard navigation, proper ARIA labels, and sufficient color contrast.
          </Typography>
          <Typography variant="h6" gutterBottom>Support</Typography>
          <Typography>
            For help, visit <Link href="https://kubernetes.io/docs/" target="_blank" rel="noreferrer">Kubernetes Docs</Link> or open an issue in your internal tracker.
          </Typography>
        </CardContent>
      </Card>
    </Stack>
  );
}
