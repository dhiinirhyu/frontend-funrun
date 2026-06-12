import {
  Box,
  Typography,
  Button,
  Stack,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import EventIcon from "@mui/icons-material/Event";
import GroupsIcon from "@mui/icons-material/Groups";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import LogoutIcon from "@mui/icons-material/Logout";
import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";

import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import Swal from "sweetalert2";

function Sidebar() {

  const navigate = useNavigate();
  const location = useLocation();

  const role = localStorage.getItem("role");

  let menu = [];

  // SUPER ADMIN
  if (role === "super_admin") {
    menu = [
      {
        title: "Dashboard",
        path: "/dashboard",
        icon: <DashboardIcon />,
      },
      {
        title: "Event",
        path: "/event",
        icon: <EventIcon />,
      },
      {
        title: "Peserta",
        path: "/peserta",
        icon: <GroupsIcon />,
      },
      {
        title: "View Peserta",
        path: "/view-peserta",
        icon: <GroupsIcon />,
      },
      {
        title: "Kelola User",
        path: "/user",
        icon: <AdminPanelSettingsIcon />,
      },
    ];
  }

  // ADMIN
  else if (role === "admin") {
    menu = [
      {
        title: "Dashboard",
        path: "/dashboard",
        icon: <DashboardIcon />,
      },
      {
        title: "Event",
        path: "/event",
        icon: <EventIcon />,
      },
      {
        title: "Peserta",
        path: "/peserta",
        icon: <GroupsIcon />,
      },
    ];
  }

  // ADMIN VIEW
  else if (role === "admin_view") {
    menu = [
      {
        title: "Dashboard",
        path: "/dashboard",
        icon: <DashboardIcon />,
      },
      {
        title: "View Peserta",
        path: "/view-peserta",
        icon: <GroupsIcon />,
      },
    ];
  }

  const handleLogout = async () => {

    const result = await Swal.fire({
      title: "Konfirmasi Logout",
      text: "Apakah Anda yakin ingin keluar?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Logout",
      cancelButtonText: "Batal",
      reverseButtons: true,
      confirmButtonColor: "#ef4444",
    });

    if (!result.isConfirmed) return;

    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");

    await Swal.fire({
      icon: "success",
      title: "Logout Berhasil",
      text: "Anda telah keluar dari sistem",
      timer: 1200,
      showConfirmButton: false,
    });

    navigate("/");
  };

  return (
    <Box
      sx={{
        width: 260,
        height: "100vh",
        position: "fixed",
        left: 0,
        top: 0,
        background:
          "linear-gradient(180deg,#071428 0%,#0B1F3A 100%)",
        borderRight:
          "1px solid rgba(255,255,255,.08)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* HEADER */}
      <Box>

        <Box
          sx={{
            p: 3,
            borderBottom:
              "1px solid rgba(255,255,255,.08)",
          }}
        >
          <Stack
            direction="row"
            spacing={2}
          >
            <Box
              sx={{
                width: 50,
                height: 50,
                borderRadius: 3,
                background:
                  "linear-gradient(135deg,#00E5B0,#00C896)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <DirectionsRunIcon />
            </Box>

            <Box>
              <Typography
                sx={{
                    color: "#FFFFFF",
                    fontWeight: 700,
                    }}
              >
                Fun Run
              </Typography>

              <Typography
                sx={{
                  color: "#FFFFFF",
                  fontSize: 13,
                    }}
              >
                {role === "super_admin"
                  ? "Super Admin"
                  : role === "admin"
                    ? "Admin Event"
                    : "Admin View"}
              </Typography>
            </Box>

          </Stack>
        </Box>

        {/* MENU */}

        <Stack
          spacing={1}
          sx={{ p: 2 }}
        >
          {menu.map((item) => (
            <Button
              key={item.path}
              component={Link}
              to={item.path}
              startIcon={item.icon}
              sx={{
                justifyContent: "flex-start",
                py: 1.5,
                borderRadius: 3,

                color:
                  location.pathname === item.path
                    ? "#fff"
                    : "#94A3B8",

                background:
                  location.pathname === item.path
                    ? "linear-gradient(135deg,#00E5B0,#00C896)"
                    : "transparent",

                "&:hover": {
                  background:
                    location.pathname === item.path
                      ? "linear-gradient(135deg,#00E5B0,#00C896)"
                      : "rgba(255,255,255,.05)",
                },
              }}
            >
              {item.title}
            </Button>
          ))}
        </Stack>

      </Box>

      {/* LOGOUT */}

      <Box sx={{ p: 2 }}>
        <Button
          fullWidth
          startIcon={<LogoutIcon />}
          onClick={handleLogout}
          sx={{
            py: 1.5,
            borderRadius: 3,
            color: "#fff",
            border:
              "1px solid rgba(255,255,255,.08)",

            "&:hover": {
              background:
                "rgba(255,255,255,.05)",
            },
          }}
        >
          Logout
        </Button>
      </Box>

    </Box>
  );
}

export default Sidebar;