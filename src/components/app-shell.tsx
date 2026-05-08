"use client";

import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import SpaceDashboardOutlinedIcon from "@mui/icons-material/SpaceDashboardOutlined";
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Container,
  Stack,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useCallback, useMemo } from "react";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: <SpaceDashboardOutlinedIcon /> },
  { label: "Users", href: "/dashboard/users", icon: <PeopleAltOutlinedIcon /> },
  { label: "Products", href: "/dashboard/products", icon: <Inventory2OutlinedIcon /> },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const initials = useMemo(() => {
    const first = session?.user?.firstName?.[0] ?? "";
    const last = session?.user?.lastName?.[0] ?? "";
    return `${first}${last}` || "AD";
  }, [session?.user?.firstName, session?.user?.lastName]);

  const handleSignOut = useCallback(() => {
    void signOut({ callbackUrl: "/login" });
  }, []);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "transparent" }}>
      <AppBar
        position="sticky"
        color="transparent"
        elevation={0}
        sx={{
          borderBottom: "1px solid rgba(226, 232, 240, 0.8)",
          backgroundColor: "rgba(255, 255, 255, 0.8)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
        }}
      >
        <Toolbar sx={{ gap: 2, minHeight: { xs: 64, md: 76 } }}>
          <Typography
            variant="h6"
            component={Link}
            href="/dashboard"
            sx={{
              color: "text.primary",
              textDecoration: "none",
              fontWeight: 900,
              letterSpacing: "-0.025em",
              background: "linear-gradient(to right, #4f46e5, #ec4899)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              whiteSpace: "nowrap",
            }}
          >
            HSA Admin
          </Typography>

          <Stack
            direction="row"
            spacing={1}
            sx={{
              flex: 1,
              justifyContent: { xs: "center", md: "flex-start" },
              overflowX: "auto",
            }}
          >
            {navItems.map((item) => {
              const active =
                item.href === "/dashboard"
                  ? pathname === item.href
                  : pathname.startsWith(item.href);

              return (
                <Button
                  key={item.href}
                  LinkComponent={Link}
                  href={item.href}
                  color={active ? "primary" : "inherit"}
                  variant={active ? "contained" : "text"}
                  startIcon={isMobile ? undefined : item.icon}
                  aria-label={item.label}
                  sx={{ minWidth: { xs: 44, sm: 96 }, px: { xs: 1.25, sm: 2 } }}
                >
                  {isMobile ? item.icon : item.label}
                </Button>
              );
            })}
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center">
            <Avatar src={session?.user?.image ?? undefined} sx={{ width: 36, height: 36 }}>
              {initials}
            </Avatar>
            <Button
              color="inherit"
              onClick={handleSignOut}
              startIcon={<LogoutOutlinedIcon />}
              sx={{ display: { xs: "none", sm: "inline-flex" } }}
            >
              Logout
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ py: { xs: 3, md: 4 } }}>
        {children}
      </Container>
    </Box>
  );
}
