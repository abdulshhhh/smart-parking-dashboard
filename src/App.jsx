// src/App.jsx
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { CssBaseline, Box } from "@mui/material";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import Analytics from "./pages/Analytics";
import "./styles/globals.css";

/** ---------- THEME CONFIG ---------- **/
const themeConfig = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: { main: mode === "light" ? "#1976d2" : "#90caf9" },
      secondary: { main: mode === "light" ? "#dc004e" : "#f48fb1" },
      background: {
        default: mode === "light" ? "#f5f5f5" : "#121212",
        paper: mode === "light" ? "#ffffff" : "#1e1e1e",
      },
    },
    typography: {
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    },
  });

/** ---------- MAIN APP COMPONENT ---------- **/
function App() {
  const [isDark, setIsDark] = useState(false);

  const handleThemeToggle = () => setIsDark((prev) => !prev);

  // Optional: Add dark class to body for global custom styles
  useEffect(() => {
    document.body.className = isDark ? "dark-theme" : "";
  }, [isDark]);

  return (
    <ThemeProvider theme={themeConfig(isDark ? "dark" : "light")}>
      <CssBaseline />
      <Router>
        <AppContent isDark={isDark} onThemeToggle={handleThemeToggle} />
      </Router>
    </ThemeProvider>
  );
}

/** ---------- APP CONTENT (ROUTER + LAYOUT) ---------- **/
function AppContent({ isDark, onThemeToggle }) {
  const location = useLocation();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: isDark ? "#121212" : "#f5f5f5",
        transition: "background-color 0.3s ease",
      }}
    >
      <Navbar
        isDark={isDark}
        onThemeToggle={onThemeToggle}
        currentPath={location.pathname}
      />

      <Box sx={{ paddingTop: 1 }}>
        <Routes>
          <Route path="/" element={<Landing isDark={isDark} />} />
          <Route path="/analytics" element={<Analytics isDark={isDark} />} />
        </Routes>
      </Box>
    </Box>
  );
}

export default App;
