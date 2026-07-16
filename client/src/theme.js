import { createTheme } from "@mui/material/styles";

const emerald = {
  50: "#ecfdf5",
  100: "#d1fae5",
  200: "#a7f3d0",
  300: "#6ee7b7",
  400: "#34d399",
  500: "#10b981",
  600: "#059669",
  700: "#047857",
  800: "#065f46",
  900: "#064e3b",
};

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: emerald[600],
      light: emerald[400],
      dark: emerald[800],
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#0f766e",
      light: "#2dd4bf",
      dark: "#115e59",
      contrastText: "#ffffff",
    },
    success: {
      main: emerald[600],
    },
    background: {
      default: "#f6fbf8",
      paper: "#ffffff",
    },
    text: {
      primary: "#10231d",
      secondary: "#5d7169",
    },
    divider: "rgba(4, 120, 87, 0.14)",
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily:
      '"Inter", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    h4: {
      fontWeight: 800,
      letterSpacing: 0,
    },
    h5: {
      fontWeight: 750,
      letterSpacing: 0,
    },
    h6: {
      fontWeight: 700,
      letterSpacing: 0,
    },
    button: {
      fontWeight: 700,
      textTransform: "none",
      letterSpacing: 0,
    },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: "#ffffff",
          color: "#10231d",
          borderBottom: "1px solid rgba(4, 120, 87, 0.14)",
          boxShadow: "0 10px 30px rgba(6, 95, 70, 0.08)",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          minHeight: 40,
        },
        containedPrimary: {
          boxShadow: "0 10px 22px rgba(5, 150, 105, 0.22)",
          "&:hover": {
            boxShadow: "0 12px 26px rgba(5, 150, 105, 0.28)",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: "1px solid rgba(4, 120, 87, 0.12)",
          boxShadow: "0 14px 32px rgba(6, 95, 70, 0.08)",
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
    MuiTextField: {
      defaultProps: {
        variant: "outlined",
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          backgroundColor: "#ffffff",
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: emerald[500],
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: emerald[600],
            borderWidth: 2,
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 700,
        },
      },
    },
  },
});

export default theme;
