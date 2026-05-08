"use client";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import { SessionProvider } from "next-auth/react";
import type { ReactNode } from "react";

import { AuthSync } from "./auth-sync";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#4f46e5", // Indigo 600
      light: "#818cf8", // Indigo 400
      dark: "#3730a3", // Indigo 800
    },
    secondary: {
      main: "#ec4899", // Pink 500
      light: "#f472b6", // Pink 400
      dark: "#be185d", // Pink 700
    },
    success: {
      main: "#10b981", // Emerald 500
    },
    background: {
      default: "#f8fafc", // Slate 50
      paper: "#ffffff",
    },
    text: {
      primary: "#0f172a", // Slate 900
      secondary: "#64748b", // Slate 500
    },
    divider: "#e2e8f0", // Slate 200
  },
  shape: {
    borderRadius: 16,
  },
  typography: {
    fontFamily: "var(--font-outfit), Inter, Arial, sans-serif",
    h1: { letterSpacing: "-0.025em", fontWeight: 800, color: "#0f172a" },
    h2: { letterSpacing: "-0.025em", fontWeight: 800, color: "#0f172a" },
    h3: { letterSpacing: "-0.02em", fontWeight: 800, color: "#0f172a" },
    h4: { letterSpacing: "-0.02em", fontWeight: 800, color: "#0f172a" },
    h5: { letterSpacing: "-0.01em", fontWeight: 700, color: "#0f172a" },
    h6: { letterSpacing: "-0.01em", fontWeight: 700, color: "#0f172a" },
    button: {
      textTransform: "none",
      fontWeight: 600,
      letterSpacing: "0.01em",
    },
    body1: { color: "#334155" },
    body2: { color: "#475569" },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: "#f8fafc",
          backgroundImage:
            "radial-gradient(at 100% 0%, rgba(79, 70, 229, 0.08) 0px, transparent 50%), radial-gradient(at 0% 100%, rgba(236, 72, 153, 0.08) 0px, transparent 50%)",
          backgroundAttachment: "fixed",
        },
        "::-webkit-scrollbar": {
          width: "10px",
          height: "10px",
        },
        "::-webkit-scrollbar-track": {
          background: "#f1f5f9",
        },
        "::-webkit-scrollbar-thumb": {
          background: "#cbd5e1",
          borderRadius: "5px",
        },
        "::-webkit-scrollbar-thumb:hover": {
          background: "#94a3b8",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.025)",
          border: "1px solid #f1f5f9",
          transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.01)",
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          padding: "8px 20px",
          boxShadow: "none",
        },
        contained: {
          backgroundImage: "linear-gradient(to right, #4f46e5, #6366f1)",
          color: "#ffffff",
          "&:hover": {
            backgroundImage: "linear-gradient(to right, #4338ca, #4f46e5)",
            boxShadow: "0 10px 15px -3px rgba(79, 70, 229, 0.3), 0 4px 6px -4px rgba(79, 70, 229, 0.2)",
          },
        },
        outlined: {
          borderWidth: "2px",
          borderColor: "#e2e8f0",
          color: "#475569",
          "&:hover": {
            borderWidth: "2px",
            borderColor: "#cbd5e1",
            backgroundColor: "#f8fafc",
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: "1px solid #e2e8f0",
        },
        head: {
          color: "#64748b",
          fontSize: 13,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.05em",
          backgroundColor: "#f8fafc",
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundColor: "#ffffff",
          transition: "all 0.2s ease",
          "&.Mui-focused": {
            boxShadow: "0 0 0 4px rgba(79, 70, 229, 0.1)",
          },
        },
        notchedOutline: {
          borderColor: "#e2e8f0",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 600,
        },
      },
    },
  },
});

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AppRouterCacheProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <SessionProvider>
          <AuthSync />
          {children}
        </SessionProvider>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
