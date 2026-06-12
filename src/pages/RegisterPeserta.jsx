import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

import {
    Box,
    Button,
    Container,
    Paper,
    TextField,
    Typography,
    CircularProgress,
    MenuItem,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useNavigate } from "react-router-dom";

function RegisterPeserta() {
    const navigate = useNavigate();

    const [namaPeserta, setNamaPeserta] = useState("");
    const [noHp, setNoHp] = useState("");
    const [eventId, setEventId] = useState("");
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadEvents();
    }, []);

    const loadEvents = async () => {
        try {
            const res = await axios.get(
                "http://127.0.0.1:8000/api/public-events"
            );

            setEvents(res.data.data || []);
        } catch (err) {
            console.log(err);

            Swal.fire({
                icon: "error",
                title: "Gagal",
                text: "Tidak dapat memuat event",
            });
        }
    };

    const handleSubmit = async () => {
        if (!namaPeserta.trim()) {
            Swal.fire({
                icon: "warning",
                title: "Nama Kosong",
                text: "Silakan isi nama peserta",
            });
            return;
        }

        if (!noHp.trim()) {
            Swal.fire({
                icon: "warning",
                title: "Nomor HP Kosong",
                text: "Silakan isi nomor HP",
            });
            return;
        }
        if (!/^[0-9]+$/.test(noHp)) {
            Swal.fire({
                icon: "warning",
                title: "Nomor HP Tidak Valid",
                text: "Nomor HP hanya boleh berisi angka",
            });
            return;
        }
        if (noHp.length < 10) {
            Swal.fire({
                icon: "warning",
                title: "Nomor HP Tidak Valid",
                text: "Nomor HP minimal 10 digit",
            });
            return;
        }

        if (!eventId) {
            Swal.fire({
                icon: "warning",
                title: "Event Belum Dipilih",
                text: "Silakan pilih event",
            });
            return;
        }

        try {
            setLoading(true);

            const res = await axios.post(
                "http://127.0.0.1:8000/api/register",
                {
                    nama_peserta: namaPeserta,
                    no_hp: noHp,
                    event_id: eventId,
                }
            );

            await Swal.fire({
                icon: "success",
                title: "",
                width: 500,
                background: "#071428",
                color: "#FFFFFF",
                confirmButtonText: "Oke",
                confirmButtonColor: "#00C896",

                html: `
    <div style="padding:0">

      <div style="
        font-size:32px;
        font-weight:800;
        margin-bottom:4px;
      ">
        Pendaftaran Berhasil
      </div>

      <div style="
        color:#94A3B8;
        margin-bottom:16px;
        font-size:14px;
      ">
        Nomor peserta berhasil dibuat
      </div>

      <div style="
        background:linear-gradient(135deg,#00E5B0,#00C896);
        padding:14px;
        border-radius:16px;
        margin-bottom:16px;
      ">
        <div style="
          font-size:12px;
          letter-spacing:3px;
          font-weight:700;
          color:white;
        ">
          NOMOR PESERTA
        </div>

        <div style="
          font-size:46px;
          font-weight:900;
          color:white;
          margin-top:4px;
          line-height:1;
        ">
          ${res.data.data.nomor_peserta}
        </div>
      </div>

      <div style="
        text-align:left;
        background:rgba(255,255,255,.05);
        padding:14px;
        border-radius:14px;
      ">

        <div style="margin-bottom:10px">
          <div style="
            color:#94A3B8;
            font-size:11px;
          ">
            NAMA PESERTA
          </div>

          <div style="
            font-size:17px;
            font-weight:700;
          ">
            ${res.data.data.nama_peserta}
          </div>
        </div>

        <div style="margin-bottom:10px">
          <div style="
            color:#94A3B8;
            font-size:11px;
          ">
            NOMOR HP
          </div>

          <div style="
            font-size:17px;
            font-weight:700;
          ">
            ${res.data.data.no_hp}
          </div>
        </div>

        <div>
          <div style="
            color:#94A3B8;
            font-size:11px;
          ">
            EVENT
          </div>

          <div style="
            font-size:17px;
            font-weight:700;
          ">
            ${res.data.data.event}
          </div>
        </div>

      </div>

    </div>
  `,
            });

            setNamaPeserta("");
            setNoHp("");
            setEventId("");

        } catch (err) {
            Swal.fire({
                icon: "error",
                title: "Gagal",
                text:
                    err.response?.data?.message ||
                    "Terjadi kesalahan",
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
            {/* Glow Kiri */}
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

            {/* Glow Kanan */}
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

            {/* Garis Futuristik */}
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
                maxWidth="xl"
                sx={{
                    minHeight: "100vh",
                    display: "flex",
                    alignItems: "center",
                    position: "relative",
                    zIndex: 2,
                }}
            >
                <Box
                    sx={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: {
                            xs: 4,
                            md: 10,
                        },
                        flexWrap: "wrap",
                    }}
                >
                    {/* LEFT CONTENT */}
                    <Box
                        sx={{
                            flex: 1,
                            minWidth: 300,
                        }}
                    >
                        <Button
                            startIcon={<ArrowBackIcon />}
                            onClick={() => navigate("/")}
                            sx={{
                                mb: 5,
                                color: "#fff",
                                border: "1px solid rgba(255,255,255,.15)",
                                borderRadius: 3,
                                px: 3,

                                "&:hover": {
                                    borderColor: "#00E5B0",
                                    background: "rgba(255,255,255,.03)",
                                },
                            }}
                        >
                            Kembali
                        </Button>

                        <Typography
                            sx={{
                                color: "#fff",
                                fontWeight: 900,
                                fontSize: {
                                    xs: "3rem",
                                    md: "5rem",
                                },
                                lineHeight: 1,
                            }}
                        >
                            Register
                        </Typography>

                        <Typography
                            sx={{
                                color: "#00E5B0",
                                fontWeight: 900,
                                fontSize: {
                                    xs: "3rem",
                                    md: "5rem",
                                },
                                lineHeight: 1,
                                mb: 4,
                            }}
                        >
                            Peserta
                        </Typography>

                        <Typography
                            sx={{
                                color: "#94A3B8",
                                fontSize: 18,
                                maxWidth: 650,
                                lineHeight: 1.8,
                            }}
                        >
                            Isi data peserta untuk mendapatkan nomor peserta
                            Fun Run secara otomatis. Sistem akan memilih
                            nomor unik sesuai range event yang dipilih.
                        </Typography>
                    </Box>

                    {/* FORM */}
                    <Paper
                        elevation={0}
                        sx={{
                            width: {
                                xs: "100%",
                                md: 580,
                            },
                            p: 5,
                            borderRadius: 5,
                            background: "rgba(255,255,255,.05)",
                            backdropFilter: "blur(20px)",
                            border: "1px solid rgba(255,255,255,.08)",
                            boxShadow:
                                "0 20px 60px rgba(0,0,0,.35)",
                        }}
                    >
                        <Typography
                            sx={{
                                color: "#FFFFFF",
                                fontWeight: 800,
                                fontSize: {
                                    xs: "1.8rem",
                                    md: "2.4rem",
                                },
                                mb: 1,
                            }}
                        >
                            Register Participant
                        </Typography>

                        <Typography
                            sx={{
                                color: "#94A3B8",
                                mb: 4,
                            }}
                        >
                            Lengkapi data peserta di bawah ini
                        </Typography>

                        <TextField
                            fullWidth
                            label="Nama Lengkap"
                            value={namaPeserta}
                            onChange={(e) =>
                                setNamaPeserta(e.target.value)
                            }
                            margin="normal"
                            sx={{
                                mb: 2,

                                "& .MuiInputLabel-root": {
                                    color: "#94A3B8",
                                },

                                "& .MuiOutlinedInput-root": {
                                    color: "#fff",
                                    borderRadius: "16px",

                                    "& fieldset": {
                                        borderColor: "rgba(255,255,255,.15)",
                                    },

                                    "&:hover fieldset": {
                                        borderColor: "#00E5B0",
                                    },

                                    "&.Mui-focused fieldset": {
                                        borderColor: "#00E5B0",
                                        borderWidth: "2px",
                                    },
                                },
                            }}
                        />

                        <TextField
                            fullWidth
                            label="Nomor HP"
                            value={noHp}
                            onChange={(e) => {
                                const onlyNumbers =
                                    e.target.value.replace(/\D/g, "");

                                setNoHp(onlyNumbers);
                            }}
                            inputProps={{
                                maxLength: 15,
                                inputMode: "numeric",
                                pattern: "[0-9]*",
                            }}
                            margin="normal"
                            sx={{
                                mb: 2,

                                "& .MuiInputLabel-root": {
                                    color: "#94A3B8",
                                },

                                "& .MuiOutlinedInput-root": {
                                    color: "#fff",
                                    borderRadius: "16px",

                                    "& fieldset": {
                                        borderColor: "rgba(255,255,255,.15)",
                                    },

                                    "&:hover fieldset": {
                                        borderColor: "#00E5B0",
                                    },

                                    "&.Mui-focused fieldset": {
                                        borderColor: "#00E5B0",
                                        borderWidth: "2px",
                                    },
                                },
                            }}
                        />

                        <TextField
                            select
                            fullWidth
                            label="Pilih Event"
                            value={eventId}
                            onChange={(e) =>
                                setEventId(e.target.value)
                            }
                            margin="normal"
                            sx={{
                                mb: 4,

                                "& .MuiInputLabel-root": {
                                    color: "#94A3B8",
                                },

                                "& .MuiOutlinedInput-root": {
                                    color: "#fff",
                                    borderRadius: "16px",

                                    "& fieldset": {
                                        borderColor: "rgba(255,255,255,.15)",
                                    },

                                    "&:hover fieldset": {
                                        borderColor: "#00E5B0",
                                    },

                                    "&.Mui-focused fieldset": {
                                        borderColor: "#00E5B0",
                                        borderWidth: "2px",
                                    },
                                },
                            }}
                        >
                            <MenuItem value="">
                                Pilih Event
                            </MenuItem>

                            {events.map((event) => (
                                <MenuItem
                                    key={event.id}
                                    value={event.id}
                                >
                                    {event.nama_event}
                                </MenuItem>
                            ))}
                        </TextField>

                        <Button
                            fullWidth
                            onClick={handleSubmit}
                            disabled={loading}
                            endIcon={
                                loading ? (
                                    <CircularProgress
                                        size={18}
                                        color="inherit"
                                    />
                                ) : (
                                    <ArrowForwardIcon />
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

                                "&:hover": {
                                    background:
                                        "linear-gradient(135deg,#00D4AA,#00B894)",
                                },
                            }}
                        >
                            {loading
                                ? "MEMPROSES..."
                                : "DAFTAR SEKARANG"}
                        </Button>
                    </Paper>
                </Box>
            </Container>
        </Box>
    );
}

export default RegisterPeserta;