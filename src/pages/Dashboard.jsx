import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import {
  Box,
  Grid,
  Paper,
  Typography,
} from "@mui/material";
import EventIcon from "@mui/icons-material/Event";
import GroupsIcon from "@mui/icons-material/Groups";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [data, setData] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    const fetchDashboard = async () => {
      try {
        const response = await axios.get(
          "http://127.0.0.1:8000/api/dashboard",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setData(response.data);
      } catch (error) {
        console.error(error);
        navigate("/");
      }
    };

    fetchDashboard();
  }, [navigate]);

  if (!data) return null;

  const cards = [
    {
      title: "Total Event",
      value: data.total_event,
      icon: <EventIcon sx={{ fontSize: 34 }} />,
    },
    {
      title: "Total Peserta",
      value: data.total_peserta,
      icon: <GroupsIcon sx={{ fontSize: 34 }} />,
    },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#071428 0%,#0B1F3A 50%,#13294B 100%)",
      }}
    >
      <Sidebar />

      <Box
        sx={{
          ml: "260px",
          p: 5,
        }}
      >
        {/* Header */}
        <Typography
          sx={{
            color: "#FFFFFF",
            fontWeight: 800,
            fontSize: {
              xs: "2.5rem",
              md: "3.5rem",
            },
            mb: 1,
          }}
        >
          Dashboard
        </Typography>

        <Typography
          sx={{
            color: "#94A3B8",
            mb: 5,
            fontSize: "1rem",
          }}
        >
          Monitoring data Fun Run secara real-time
        </Typography>

        {/* Cards */}
        <Grid container spacing={3}>
          {cards.map((card) => (
            <Grid item xs={12} md={6} lg={4} key={card.title}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: 5,
                  background: "rgba(255,255,255,0.05)",
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  transition: "0.3s",

                  "&:hover": {
                    transform: "translateY(-4px)",
                    borderColor: "#00E5B0",
                  },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Box>
                    <Typography
                      sx={{
                        color: "#94A3B8",
                        fontSize: "0.95rem",
                        mb: 1,
                      }}
                    >
                      {card.title}
                    </Typography>

                    <Typography
                      sx={{
                        color: "#FFFFFF",
                        fontWeight: 800,
                        fontSize: "3rem",
                        lineHeight: 1,
                      }}
                    >
                      {card.value}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      color: "#00E5B0",
                    }}
                  >
                    {card.icon}
                  </Box>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* Welcome Section */}
        <Paper
          elevation={0}
          sx={{
            mt: 5,
            p: 4,
            borderRadius: 5,
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <Typography
            sx={{
              color: "#FFFFFF",
              fontWeight: 700,
              fontSize: "1.5rem",
              mb: 1,
            }}
          >
            Selamat Datang 👋
          </Typography>

          <Typography
            sx={{
              color: "#94A3B8",
              lineHeight: 1.8,
            }}
          >
            Gunakan dashboard ini untuk mengelola event, peserta,
            dan proses pengambilan nomor peserta Fun Run secara
            real-time.
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}

export default Dashboard;