import { useState } from "react";
import axios from "axios";
import {
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
  CircularProgress,
} from "@mui/material";
import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async () => {

    if (!email.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Email Kosong",
        text: "Silakan masukkan email",
      });
      return;
    }

    if (!password.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Password Kosong",
        text: "Silakan masukkan password",
      });
      return;
    }

    try {

      setLoading(true);

      const response = await axios.post(
        "http://127.0.0.1:8000/api/login",
        {
          email,
          password,
        }
      );

      // =========================
      // SIMPAN TOKEN
      // =========================

      localStorage.setItem(
        "token",
        response.data.token
      );

      localStorage.setItem(
        "role",
        response.data.role
      );

      localStorage.setItem(
        "event_id",
        response.data.event_id || ""
      );

      localStorage.setItem(
        "event_name",
        response.data.event?.nama_event || ""
      );

      localStorage.setItem(
        "event",
        JSON.stringify(
          response.data.event || {}
        )
      );

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      console.log(
        "ROLE :",
        response.data.role
      );

      console.log(
        "USER :",
        response.data.user
      );

      console.log(
        "EVENT ID :",
        response.data.event_id
      );

      console.log(
        "EVENT :",
        response.data.event
      );

      await Swal.fire({
        icon: "success",
        title: "Login Berhasil",
        text: "Selamat datang di Sistem Fun Run",
        timer: 1500,
        showConfirmButton: false,
      });

      // =========================
      // REDIRECT BERDASARKAN ROLE
      // =========================

      if (
        response.data.role === "super_admin"
      ) {

        navigate("/dashboard");

      }
      else if (
        response.data.role === "admin"
      ) {

        navigate("/dashboard");

      }
      else if (
        response.data.role === "admin_view"
      ) {

        navigate("/dashboard");

      }
      else {

        navigate("/");

      }

    } catch (error) {

      console.error(error);

      Swal.fire({
        icon: "error",
        title: "Login Gagal",
        text: "Email atau password salah",
      });

    } finally {

      setLoading(false);

    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#071428 0%,#0B1F3A 50%,#13294B 100%)",
        position: "relative",
        overflow: "hidden",

        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          backgroundImage: `
        linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px)
      `,
          backgroundSize: "60px 60px",
        },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          width: 450,
          height: 450,
          borderRadius: "50%",
          background: "#00E5B0",
          filter: "blur(180px)",
          opacity: 0.12,
          top: -150,
          left: -150,
        }}
      />

      <Box
        sx={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "#3B82F6",
          filter: "blur(220px)",
          opacity: 0.12,
          bottom: -200,
          right: -200,
        }}
      />

      <Container
        maxWidth="sm"
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          zIndex: 2,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            width: "100%",
            p: 5,
            borderRadius: 5,
            background: "rgba(255,255,255,.05)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,.08)",
          }}
        >
          <Box
            sx={{
              textAlign: "center",
              mb: 4,
            }}
          >
            <DirectionsRunIcon
              sx={{
                fontSize: 55,
                color: "#00E5B0",
                mb: 2,
              }}
            />

            <Typography
              sx={{
                color: "#FFFFFF",
                fontWeight: 800,
                fontSize: "2rem",
              }}
            >
              Admin Login
            </Typography>

            <Typography
              sx={{
                color: "#94A3B8",
                mt: 1,
              }}
            >
              Masuk ke sistem manajemen Fun Run
            </Typography>
          </Box>

          <TextField
            fullWidth
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            variant="outlined"
            margin="normal"
            sx={{
              mb: 3,

              "& .MuiInputLabel-root": {
                color: "#94A3B8",
              },

              "& .MuiInputLabel-root.Mui-focused": {
                color: "#00E5B0",
              },

              "& .MuiOutlinedInput-root": {
                color: "#FFFFFF",
                borderRadius: "16px",

                "& fieldset": {
                  borderColor: "rgba(255,255,255,0.15)",
                },

                "&:hover fieldset": {
                  borderColor: "#00E5B0",
                },

                "&.Mui-focused fieldset": {
                  borderColor: "#00E5B0",
                  borderWidth: "2px",
                },
              },

              "& input": {
                color: "#FFFFFF",
              },
            }}
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            variant="outlined"
            margin="normal"
            sx={{
              mb: 4,

              "& .MuiInputLabel-root": {
                color: "#94A3B8",
              },

              "& .MuiInputLabel-root.Mui-focused": {
                color: "#00E5B0",
              },

              "& .MuiOutlinedInput-root": {
                color: "#FFFFFF",
                borderRadius: "16px",

                "& fieldset": {
                  borderColor: "rgba(255,255,255,0.15)",
                },

                "&:hover fieldset": {
                  borderColor: "#00E5B0",
                },

                "&.Mui-focused fieldset": {
                  borderColor: "#00E5B0",
                  borderWidth: "2px",
                },
              },

              "& input": {
                color: "#FFFFFF",
              },
            }}
          />

          <Button
            fullWidth
            onClick={handleLogin}
            disabled={loading}
            startIcon={
              loading ? (
                <CircularProgress size={18} color="inherit" />
              ) : (
                <AdminPanelSettingsIcon />
              )
            }
            sx={{
              py: 1.8,
              borderRadius: 3,
              background:
                "linear-gradient(135deg,#00E5B0,#00C896)",
              color: "#fff",
              fontWeight: 700,
              fontSize: "1rem",
              mb: 2,

              "&:hover": {
                background:
                  "linear-gradient(135deg,#00D4AA,#00B894)",
              },
            }}
          >
            {loading ? "Memproses..." : "Login"}
          </Button>

          <Button
            fullWidth
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate("/")}
            sx={{
              py: 1.5,
              borderRadius: 3,
              color: "#fff",
              borderColor: "rgba(255,255,255,.15)",

              "&:hover": {
                borderColor: "#00E5B0",
              },
            }}
          >
            Kembali ke Beranda
          </Button>
        </Paper>
      </Container>
    </Box>

  );
}

export default Login;
