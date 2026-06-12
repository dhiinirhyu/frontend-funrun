import { useState } from "react";
import axios from "axios";
import {
    Box,
    Typography,
    TextField,
    Button,
    Paper,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function ViewPeserta() {
    const [nomor, setNomor] = useState("");

    const navigate = useNavigate();

    const [tvWindow, setTvWindow] = useState(null);

    const handleCari = async () => {

        if (!nomor.trim()) {
            Swal.fire({
                icon: "warning",
                title: "Nomor Kosong",
                text: "Masukkan nomor peserta",
            });
            return;
        }

        try {

            const token =
                localStorage.getItem("token");

            const response = await axios.get(
                `http://127.0.0.1:8000/api/find-number/${nomor}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            console.log("FULL RESPONSE =", response.data);

            localStorage.setItem(
                "peserta",
                JSON.stringify(response.data)
            );

            if (!tvWindow || tvWindow.closed) {

                const tv = window.open(
                    "/display-number",
                    "tv_display"
                );

                setTvWindow(tv);

            } else {

                tvWindow.location.reload();
                tvWindow.focus();

            }

        } catch (error) {

            Swal.fire({
                icon: "error",
                title: "Tidak Ditemukan",
                text: "Nomor peserta tidak ditemukan",
            });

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
            {/* Glow Hijau */}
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

            {/* Glow Biru */}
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

            <Box
                sx={{
                    maxWidth: 1400,
                    mx: "auto",
                    minHeight: "100vh",
                    px: 6,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    position: "relative",
                    zIndex: 2,
                }}
            >
                {/* LEFT */}
                <Box sx={{ width: "45%" }}>
                    <Button
                        startIcon={<ArrowBackIcon />}
                        onClick={() => navigate("/dashboard")}
                        sx={{
                            mb: 4,
                            color: "#fff",
                            border: "1px solid rgba(255,255,255,.1)",
                            borderRadius: 3,
                            px: 3,
                        }}
                    >
                        BACK
                    </Button>

                    <Typography
                        sx={{
                            fontSize: {
                                xs: "4rem",
                                md: "7rem",
                            },
                            fontWeight: 900,
                            lineHeight: 0.9,
                            color: "#fff",
                        }}
                    >
                        View
                    </Typography>

                    <Typography
                        sx={{
                            fontSize: {
                                xs: "4rem",
                                md: "7rem",
                            },
                            fontWeight: 900,
                            lineHeight: 0.9,
                            color: "#00E5B0",
                            mb: 4,
                        }}
                    >
                        Number
                    </Typography>

                    <Typography
                        sx={{
                            color: "#D1D5DB",
                            fontSize: "1.2rem",
                            maxWidth: 600,
                            lineHeight: 1.8,
                        }}
                    >
                        Masukkan nomor peserta untuk melihat
                        detail participant dan menampilkan
                        nomor BIB ke layar TV secara realtime.
                    </Typography>
                </Box>

                {/* RIGHT */}
                <Paper
                    elevation={0}
                    sx={{
                        width: 550,
                        p: 5,
                        borderRadius: 5,
                        background: "rgba(255,255,255,.05)",
                        backdropFilter: "blur(20px)",
                        border: "1px solid rgba(255,255,255,.08)",
                    }}
                >
                    <Typography
                        sx={{
                            color: "#FFFFFF",
                            fontWeight: 800,
                            fontSize: "2.5rem",
                            mb: 1,
                        }}
                    >
                        Search Number
                    </Typography>

                    <Typography
                        sx={{
                            color: "#94A3B8",
                            mb: 4,
                        }}
                    >
                        Cari nomor peserta dengan cepat
                    </Typography>

                    <TextField
                        fullWidth
                        placeholder="Masukkan Nomor Peserta"
                        value={nomor}
                        onChange={(e) =>
                            setNomor(e.target.value)
                        }
                        sx={{
                            mb: 4,

                            "& .MuiOutlinedInput-root": {
                                color: "#FFFFFF",
                                borderRadius: "16px",

                                "& fieldset": {
                                    borderColor:
                                        "rgba(255,255,255,0.15)",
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

                            "& input::placeholder": {
                                color: "#94A3B8",
                                opacity: 1,
                            },
                        }}
                    />

                    <Button
                        fullWidth
                        startIcon={<SearchIcon />}
                        onClick={handleCari}
                        sx={{
                            py: 1.8,
                            borderRadius: 3,
                            background:
                                "linear-gradient(135deg,#00E5B0,#00C896)",
                            color: "#fff",
                            fontWeight: 700,
                            fontSize: "1rem",

                            "&:hover": {
                                background:
                                    "linear-gradient(135deg,#00D4AA,#00B894)",
                            },
                        }}
                    >
                        VIEW NUMBER
                    </Button>
                </Paper>
            </Box>
        </Box>
    );
}

export default ViewPeserta;