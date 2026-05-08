"use client";

import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo } from "react";

import { ErrorView, LoadingView } from "@/components/status-view";
import { useUsersStore } from "@/store/users-store";

function Detail({ label, value }: { label: string; value?: string | number }) {
  return (
    <Box>
      <Typography variant="caption" color="text.secondary" fontWeight={700}>
        {label}
      </Typography>
      <Typography fontWeight={700}>{value || "Not available"}</Typography>
    </Box>
  );
}

export default function UserDetailPage() {
  const params = useParams<{ id: string }>();
  const selectedUser = useUsersStore((state) => state.selectedUser);
  const loading = useUsersStore((state) => state.loading);
  const error = useUsersStore((state) => state.error);
  const loadUser = useUsersStore((state) => state.loadUser);

  useEffect(() => {
    if (params.id) {
      void loadUser(params.id);
    }
  }, [loadUser, params.id]);

  const fullName = useMemo(() => {
    if (!selectedUser) {
      return "";
    }

    return `${selectedUser.firstName} ${selectedUser.maidenName ? `${selectedUser.maidenName} ` : ""}${selectedUser.lastName}`;
  }, [selectedUser]);

  if (loading && !selectedUser) {
    return <LoadingView label="Loading user" />;
  }

  if (error) {
    return <ErrorView message={error} />;
  }

  if (!selectedUser) {
    return null;
  }

  return (
    <Stack spacing={3}>
      <Box>
        <Button LinkComponent={Link} href="/dashboard/users" startIcon={<ArrowBackOutlinedIcon />}>
          Back to Users
        </Button>
      </Box>

      <Card>
        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems={{ md: "center" }}>
            <Avatar src={selectedUser.image} sx={{ width: 96, height: 96, fontSize: 36 }}>
              {selectedUser.firstName[0]}
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
                <Typography variant="h4" fontWeight={900}>
                  {fullName}
                </Typography>
                <Chip label={selectedUser.gender} sx={{ textTransform: "capitalize" }} />
              </Stack>
              <Typography color="text.secondary" sx={{ mt: 1 }}>
                {selectedUser.email} | {selectedUser.phone}
              </Typography>
            </Box>
          </Stack>

          <Divider sx={{ my: 4 }} />

          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 4 }}>
              <Detail label="Username" value={selectedUser.username} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Detail label="Age" value={selectedUser.age} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Detail label="Birth Date" value={selectedUser.birthDate} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Detail label="Blood Group" value={selectedUser.bloodGroup} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Detail label="Height" value={selectedUser.height ? `${selectedUser.height} cm` : undefined} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Detail label="Weight" value={selectedUser.weight ? `${selectedUser.weight} kg` : undefined} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Detail
                label="Address"
                value={[
                  selectedUser.address?.address,
                  selectedUser.address?.city,
                  selectedUser.address?.state,
                  selectedUser.address?.country,
                ]
                  .filter(Boolean)
                  .join(", ")}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Detail
                label="Company"
                value={`${selectedUser.company?.name || "Not available"}${selectedUser.company?.title ? ` | ${selectedUser.company.title}` : ""}`}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Stack>
  );
}
