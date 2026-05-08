"use client";

import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Container,
  Divider,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { FormEvent, useCallback, useMemo, useState } from "react";

export function LoginForm() {
  const searchParams = useSearchParams();
  const callbackUrl = useMemo(
    () => searchParams.get("callbackUrl") || "/dashboard",
    [searchParams],
  );
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const canSubmit = username.trim().length > 0 && password.length > 0 && !submitting;

  const fillDemoCredentials = useCallback(() => {
    setUsername("emilys");
    setPassword("emilyspass");
    setError("");
  }, []);

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setError("");

      if (!username.trim() || !password) {
        setError("Enter a username and password to continue.");
        return;
      }

      setSubmitting(true);

      const result = await signIn("credentials", {
        username: username.trim(),
        password,
        redirect: false,
        callbackUrl,
      });

      setSubmitting(false);

      if (result?.error) {
        const message =
          result.error === "DUMMYJSON_RATE_LIMIT"
            ? "DummyJSON blocked too many login requests temporarily. Wait a few minutes, then try again with the same credentials."
            : "Login failed. Check the credentials and try again.";

        setError(message);
        return;
      }

      window.location.replace(callbackUrl);
    },
    [callbackUrl, password, username],
  );

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "#f8fafc",
        p: { xs: 2, md: 4 },
      }}
    >
      <Container maxWidth="lg" disableGutters>
        <Card
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            overflow: "hidden",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)",
            borderRadius: { xs: 4, md: 6 },
            minHeight: { md: 640 },
          }}
        >
          {/* Left Side: Student Image */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              position: "relative",
              flexDirection: "column",
              justifyContent: "space-between",
              p: 5,
              color: "common.white",
              backgroundColor: "#1e293b", // Fallback color
            }}
          >
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                backgroundImage:
                  "linear-gradient(to bottom, rgba(30, 41, 59, 0.4), rgba(15, 23, 42, 0.9)), url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop')",
                backgroundPosition: "center",
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
              }}
            />
            
            <Stack direction="row" spacing={1.5} alignItems="center" sx={{ position: "relative", zIndex: 1 }}>
              <Avatar sx={{ bgcolor: "primary.main", color: "common.white" }}>
                <AdminPanelSettingsOutlinedIcon />
              </Avatar>
              <Typography variant="h6" fontWeight={900} color="common.white">
                Help Study Abroad
              </Typography>
            </Stack>

            <Box sx={{ position: "relative", zIndex: 1, mb: 4 }}>
              <Typography variant="h3" fontWeight={900} color="common.white" sx={{ lineHeight: 1.1, mb: 2 }}>
                Unlock Your <br />
                Global Potential
              </Typography>
              <Typography sx={{ color: "rgba(255,255,255,0.9)", fontSize: "1.1rem" }}>
                Manage students, track progress, and oversee applications in one unified dashboard.
              </Typography>
            </Box>
          </Box>

          {/* Right Side: Login Form */}
          <Box sx={{ p: { xs: 4, sm: 6, md: 8 }, bgcolor: "white", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <Box sx={{ maxWidth: 400, width: "100%", mx: "auto" }}>
              <Typography variant="h4" fontWeight={900} sx={{ mb: 1, color: "text.primary" }}>
                Admin Login
              </Typography>
              <Typography color="text.secondary" sx={{ mb: 4 }}>
                Welcome back! Please enter your details.
              </Typography>

              {error ? (
                <Alert
                  severity={error.includes("temporarily") ? "warning" : "error"}
                  sx={{ width: "100%", mb: 3 }}
                >
                  {error}
                </Alert>
              ) : null}

              <Stack component="form" spacing={3} onSubmit={handleSubmit} sx={{ width: "100%" }}>
                <TextField
                  label="Username"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  autoComplete="username"
                  required
                  fullWidth
                />
                <TextField
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  required
                  fullWidth
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label={showPassword ? "Hide password" : "Show password"}
                          onClick={() => setShowPassword((current) => !current)}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOffOutlinedIcon /> : <VisibilityOutlinedIcon />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={!canSubmit}
                  endIcon={!submitting ? <ArrowForwardRoundedIcon /> : undefined}
                  sx={{ minHeight: 52, fontSize: "1.05rem", mt: 1 }}
                >
                  {submitting ? <CircularProgress color="inherit" size={24} /> : "Sign In"}
                </Button>
              </Stack>

              <Divider sx={{ my: 4 }}>
                <Typography variant="body2" color="text.secondary">Or continue with</Typography>
              </Divider>

              <Stack
                direction="row"
                spacing={2}
                alignItems="center"
                justifyContent="space-between"
                sx={{ bgcolor: "#f8fafc", p: 2, borderRadius: 3, border: "1px solid #e2e8f0" }}
              >
                <Box>
                  <Typography variant="body2" fontWeight={800} color="primary.main">
                    Demo Mode
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    emilys / emilyspass
                  </Typography>
                </Box>
                <Button variant="outlined" onClick={fillDemoCredentials} size="small">
                  Autofill
                </Button>
              </Stack>
            </Box>
          </Box>
        </Card>
      </Container>
    </Box>
  );
}
