import { useEffect, useState } from "react";
import {
    Box,
    Typography,
    Paper,
} from "@mui/material";

function DisplayNumber() {

    const [peserta, setPeserta] =
        useState(null);

    useEffect(() => {

        try {

            const pesertaData =
                localStorage.getItem("peserta");

            console.log(
                "PESERTA STORAGE =",
                pesertaData
            );

            if (
                !pesertaData ||
                pesertaData === "undefined"
            ) {
                return;
            }

            const parsed =
                JSON.parse(pesertaData);

            setPeserta(parsed);

        } catch (err) {

            console.error(
                "JSON ERROR",
                err
            );

        }

    }, []);

    if (!peserta) {
        return (
            <Box
                sx={{
                    minHeight: "100vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    background: "#071428",
                }}
            >
                <Typography
                    sx={{
                        color: "#fff",
                        fontSize: "2rem",
                    }}
                >
                    Menunggu Data Peserta...
                </Typography>
            </Box>
        );
    }

    return (
        <Box
            sx={{
                minHeight: "100vh",
                background:
                    "linear-gradient(135deg,#071428 0%,#0B1F3A 50%,#13294B 100%)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                p: 4,
            }}
        >
            <Paper
                elevation={0}
                sx={{
                    width: "95%",
                    maxWidth: 1200,
                    p: 5,
                    borderRadius: 6,
                    background:
                        "rgba(255,255,255,.05)",
                    backdropFilter: "blur(20px)",
                    border:
                        "1px solid rgba(255,255,255,.08)",
                }}
            >
                <Typography
                    sx={{
                        color: "#00E5B0",
                        fontWeight: 900,
                        fontSize: "2rem",
                        textAlign: "center",
                        mb: 2,
                    }}
                >
                    {peserta.event?.nama_event ||
                        "FUN RUN"}
                </Typography>

                <Typography
                    sx={{
                        color: "#fff",
                        fontWeight: 900,
                        fontSize: "10rem",
                        textAlign: "center",
                        lineHeight: 1,
                    }}
                >
                    {peserta.nomor_peserta}
                </Typography>

                <Typography
                    sx={{
                        color: "#fff",
                        fontWeight: 800,
                        fontSize: "3rem",
                        textAlign: "center",
                        mt: 2,
                    }}
                >
                    {peserta.nama_peserta}
                </Typography>
            </Paper>
        </Box>
    );
}

export default DisplayNumber;