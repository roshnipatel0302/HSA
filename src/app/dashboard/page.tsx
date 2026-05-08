"use client";

import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import Link from "next/link";
import { useSession } from "next-auth/react";

const cards = [
  {
    title: "Users",
    description: "Browse, search, paginate, and open user profiles from DummyJSON.",
    href: "/dashboard/users",
    icon: <PeopleAltOutlinedIcon fontSize="large" color="primary" />,
  },
  {
    title: "Products",
    description: "Review products with API-side pagination, search, and categories.",
    href: "/dashboard/products",
    icon: <Inventory2OutlinedIcon fontSize="large" color="secondary" />,
  },
];

export default function DashboardPage() {
  const { data: session } = useSession();

  return (
    <Stack spacing={4}>
      <Box>
        <Typography variant="overline" color="primary" fontWeight={800}>
          Admin Dashboard
        </Typography>
        <Typography variant="h4" fontWeight={900} sx={{ mt: 0.5 }}>
          Welcome, {session?.user?.firstName ?? "Admin"}
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1, maxWidth: 760, fontSize: "1.1rem" }}>
          Welcome to your completely reimagined command center. Dive into real-time insights, manage your users seamlessly, and explore your vast product catalog with lightning speed.
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ height: "100%", background: "linear-gradient(135deg, #4f46e5 0%, #ec4899 100%)", color: "white" }}>
            <CardContent sx={{ position: "relative", overflow: "hidden", p: 4 }}>
              <Box sx={{ position: "absolute", top: -20, right: -20, opacity: 0.1 }}>
                <ShieldOutlinedIcon sx={{ fontSize: 160 }} />
              </Box>
              <Stack spacing={1} sx={{ position: "relative", zIndex: 1 }}>
                <Typography variant="overline" sx={{ color: "rgba(255,255,255,0.8)", fontWeight: 800 }}>System Status</Typography>
                <Typography variant="h4" fontWeight={900}>Fully Protected</Typography>
                <Typography sx={{ color: "rgba(255,255,255,0.9)", mt: 1 }}>
                  Your session token is active and securely synced via NextAuth and Zustand.
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 8 }}>
          <Card sx={{ height: "100%" }}>
            <CardContent sx={{ p: 4 }}>
              <Stack direction={{ xs: "column", md: "row" }} spacing={4} alignItems="center" height="100%">
                <Box sx={{ flex: 1 }}>
                  <Typography variant="overline" color="primary" fontWeight={800}>Quick Actions</Typography>
                  <Typography variant="h5" fontWeight={900} sx={{ mt: 1, mb: 2 }}>
                    What would you like to do today?
                  </Typography>
                  <Typography color="text.secondary" sx={{ mb: 3 }}>
                    Access your entire dataset powered by the DummyJSON API. Everything is instantly loaded and cached for a seamless experience.
                  </Typography>
                  <Stack direction="row" spacing={2}>
                    <Button variant="contained" LinkComponent={Link} href="/dashboard/users" startIcon={<PeopleAltOutlinedIcon />}>
                      Manage Users
                    </Button>
                    <Button variant="outlined" LinkComponent={Link} href="/dashboard/products" startIcon={<Inventory2OutlinedIcon />}>
                      View Products
                    </Button>
                  </Stack>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {cards.map((card) => (
          <Grid key={card.href} size={{ xs: 12, md: 6 }}>
            <Card sx={{ height: "100%" }}>
              <CardContent>
                <Stack spacing={2}>
                  {card.icon}
                  <Typography variant="h5" fontWeight={900}>
                    {card.title}
                  </Typography>
                  <Typography color="text.secondary">{card.description}</Typography>
                  <Box>
                    <Button variant="contained" LinkComponent={Link} href={card.href}>
                      Open {card.title}
                    </Button>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Stack>
  );
}
