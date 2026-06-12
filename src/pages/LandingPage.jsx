import { Box, Button, Container, Typography } from "@mui/material";
import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
    const navigate = useNavigate();

    return (
        <Box
            sx={{
                height: "100vh",
                width: "100vw",
                overflow: "hidden",
                position: "relative",
                background:
                    "linear-gradient(135deg, #071428 0%, #0B1F3A 50%, #13294B 100%)",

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
            {/* Glow kiri */}
            <Box
                sx={{
                    position: "absolute",
                    width: 500,
                    height: 500,
                    borderRadius: "50%",
                    background: "#00E5B0",
                    filter: "blur(180px)",
                    opacity: 0.12,
                    top: -200,
                    left: -200,
                }}
            />

            {/* Glow kanan */}
            <Box
                sx={{
                    position: "absolute",
                    width: 600,
                    height: 600,
                    borderRadius: "50%",
                    background: "#3B82F6",
                    filter: "blur(220px)",
                    opacity: 0.12,
                    bottom: -250,
                    right: -250,
                }}
            />

            {/* Garis futuristik */}
            <Box
                sx={{
                    position: "absolute",
                    width: "140%",
                    height: "1px",
                    background:
                        "linear-gradient(90deg,transparent,#00E5B0,transparent)",
                    top: "22%",
                    left: "-20%",
                    opacity: 0.3,
                    transform: "rotate(-8deg)",
                }}
            />

            <Box
                sx={{
                    position: "absolute",
                    width: "140%",
                    height: "1px",
                    background:
                        "linear-gradient(90deg,transparent,#3B82F6,transparent)",
                    bottom: "20%",
                    left: "-20%",
                    opacity: 0.3,
                    transform: "rotate(8deg)",
                }}
            />

            <Container
                maxWidth="lg"
                sx={{
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    zIndex: 2,
                }}
            >
                <Box
                    sx={{
                        textAlign: "center",
                        width: "100%",
                    }}
                >
                    <Typography
                        sx={{
                            color: "#00E5B0",
                            fontWeight: 700,
                            letterSpacing: 6,
                            mb: 2,
                            fontSize: {
                                xs: "0.75rem",
                                md: "1rem",
                            },
                        }}
                    >
                        FUN RUN REGISTRATION SYSTEM
                    </Typography>

                    <Typography
                        sx={{
                            color: "#FFFFFF",
                            fontWeight: 900,
                            lineHeight: 1,
                            fontSize: {
                                xs: "3.5rem",
                                md: "5.5rem",
                            },
                        }}
                    >
                        Ambil
                    </Typography>

                    <Typography
                        sx={{
                            color: "#00E5B0",
                            fontWeight: 900,
                            lineHeight: 1,
                            fontSize: {
                                xs: "3.5rem",
                                md: "5.5rem",
                            },
                        }}
                    >
                        Nomor
                    </Typography>

                    <Typography
                        sx={{
                            color: "#FFFFFF",
                            fontWeight: 900,
                            lineHeight: 1,
                            mb: 3,
                            fontSize: {
                                xs: "3.5rem",
                                md: "5.5rem",
                            },
                        }}
                    >
                        Peserta
                    </Typography>

                    <Typography
                        sx={{
                            color: "#94A3B8",
                            maxWidth: "750px",
                            mx: "auto",
                            mb: 5,
                            lineHeight: 1.8,
                            fontSize: {
                                xs: "0.95rem",
                                md: "1.1rem",
                            },
                        }}
                    >
                        Registrasi peserta Fun Run secara cepat, modern,
                        dan real-time. Sistem otomatis menghasilkan nomor
                        peserta sesuai event yang dipilih serta mendukung
                        proses check-in yang lebih efisien.
                    </Typography>

                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            gap: 2,
                            flexWrap: "wrap",
                        }}
                    >
                        <Button
                            startIcon={<DirectionsRunIcon />}
                            onClick={() => navigate("/register")}
                            sx={{
                                px: 5,
                                py: 1.7,
                                minWidth: 250,
                                borderRadius: "16px",
                                background:
                                    "linear-gradient(135deg,#00E5B0,#00C896)",
                                color: "#fff",
                                fontWeight: 700,
                                fontSize: "1rem",
                                textTransform: "none",
                                boxShadow:
                                    "0 20px 40px rgba(0,229,176,.25)",

                                "&:hover": {
                                    background:
                                        "linear-gradient(135deg,#00D4AA,#00B894)",
                                },
                            }}
                        >
                            Ambil Nomor Peserta
                        </Button>

                        <Button
                            startIcon={<AdminPanelSettingsIcon />}
                            onClick={() => navigate("/login")}
                            variant="outlined"
                            sx={{
                                px: 5,
                                py: 1.7,
                                minWidth: 220,
                                borderRadius: "16px",
                                color: "#fff",
                                borderColor: "rgba(255,255,255,.2)",
                                textTransform: "none",
                                fontWeight: 600,

                                "&:hover": {
                                    borderColor: "#00E5B0",
                                    background:
                                        "rgba(255,255,255,.03)",
                                },
                            }}
                        >
                            Login Admin
                        </Button>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}