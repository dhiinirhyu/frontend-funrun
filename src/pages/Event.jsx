
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import {
  Box,
  Paper,
  Typography,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  IconButton,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import AddIcon from "@mui/icons-material/Add";
import PrintIcon from "@mui/icons-material/Print";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import EventIcon from "@mui/icons-material/Event";
import Swal from "sweetalert2";

export default function Event() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    nama_event: "",
    lokasi: "",
    tanggal_event: "",
    nomor_awal: "",
    nomor_akhir: "",
    deskripsi: "",
  });

  const token = localStorage.getItem("token");

  const role = localStorage.getItem("role");
  const isSuperAdmin = role === "super_admin";

  const loadData = async () => {
    try {

      const res = await axios.get(
        "http://127.0.0.1:8000/api/events",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setEvents(res.data.data || []);

    } catch (e) {

      if (e.response?.status === 401) {

        localStorage.removeItem("token");

        Swal.fire({
          icon: "warning",
          title: "Session Habis",
          text: "Silakan login kembali",
        }).then(() => {
          window.location.href = "/";
        });

        return;
      }

      console.error(e);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setEditId(null);
    setFormData({
      nama_event: "",
      lokasi: "",
      tanggal_event: "",
      nomor_awal: "",
      nomor_akhir: "",
      deskripsi: "",
    });
  };

  const handleSave = async () => {
    try {

      if (!isSuperAdmin && !editId) {
        Swal.fire({
          icon: "error",
          title: "Akses Ditolak",
          text: "Hanya Super Admin yang dapat menambah event",
        });
        return;
      }

      const newErrors = {};

      if (!formData.nama_event?.trim()) {
        newErrors.nama_event = "Nama event wajib diisi";
      }

      if (!formData.lokasi?.trim()) {
        newErrors.lokasi = "Lokasi wajib diisi";
      }

      if (!formData.tanggal_event) {
        newErrors.tanggal_event = "Tanggal event wajib diisi";
      }

      if (!formData.nomor_awal) {
        newErrors.nomor_awal = "Nomor awal wajib diisi";
      }

      if (!formData.nomor_akhir) {
        newErrors.nomor_akhir = "Nomor akhir wajib diisi";
      }

      if (!formData.deskripsi?.trim()) {
        newErrors.deskripsi = "Deskripsi wajib diisi";
      }

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }

      setErrors({});

      if (editId) {
        await axios.put(
          `http://127.0.0.1:8000/api/events/${editId}`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      } else {
        await axios.post(
          "http://127.0.0.1:8000/api/events",
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      }

      setOpen(false);
      resetForm();

      await loadData();

      Swal.fire({
        icon: "success",
        title: "Berhasil",
        text: editId
          ? "Data event berhasil diupdate"
          : "Data event berhasil ditambahkan",
        timer: 1500,
        showConfirmButton: false,
      });

    } catch (e) {

      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: "Proses gagal",
      });

    }
  };

  const handleEdit = (row) => {
    setEditId(row.id);
    setFormData(row);
    setOpen(true);
  };

  const handleDelete = async (id) => {

    if (!isSuperAdmin) {
      Swal.fire({
        icon: "error",
        title: "Akses Ditolak",
        text: "Hanya Super Admin yang dapat menghapus event",
      });
      return;
    }

    const result = await Swal.fire({
      title: "Hapus Event?",
      text: "Data tidak dapat dikembalikan",
      icon: "warning",
      showCancelButton: true,
    });

    if (!result.isConfirmed) return;

    await axios.delete(`http://127.0.0.1:8000/api/events/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    loadData();
    Swal.fire("Berhasil", "Event dihapus", "success");
  };

  const filtered = useMemo(
    () =>
      events.filter(
        (x) =>
          x.nama_event?.toLowerCase().includes(search.toLowerCase()) ||
          x.lokasi?.toLowerCase().includes(search.toLowerCase())
      ),
    [events, search]
  );

  const columns = [
    { field: "nama_event", headerName: "Nama Event", flex: 1.5 },
    { field: "lokasi", headerName: "Lokasi", flex: 1 },
    { field: "tanggal_event", headerName: "Tanggal", flex: 1 },
    {
      field: "range",
      headerName: "Range Nomor",
      flex: 1,
      renderCell: (p) => `${p.row.nomor_awal} - ${p.row.nomor_akhir}`,
    },
    {
      field: "action",
      headerName: "Action",
      width: isSuperAdmin ? 140 : 80,
      renderCell: (p) => (
        <>
          <IconButton onClick={() => handleEdit(p.row)}>
            <EditIcon sx={{ color: "#00E5B0" }} />
          </IconButton>

          {isSuperAdmin && (
            <IconButton onClick={() => handleDelete(p.row.id)}>
              <DeleteIcon sx={{ color: "#ff6b6b" }} />
            </IconButton>
          )}
        </>
      ),
    },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top right,#12396b 0%,#071428 50%,#05101f 100%)",
      }}
    >
      <Sidebar />

      <Box sx={{ ml: "260px", p: 4 }}>
        {/* HEADER */}
        <Box mb={4}>
          <Typography
            sx={{
              fontSize: 38,
              fontWeight: 800,
              color: "#fff",
              mb: 0.5,
            }}
          >
            Event Management
          </Typography>

          <Typography
            sx={{
              color: "#94A3B8",
              fontSize: 15,
            }}
          >
            Kelola seluruh event Fun Run
          </Typography>
        </Box>

        {/* SEARCH CARD */}
        <Paper
          elevation={0}
          sx={{
            p: 3,
            mb: 4,
            borderRadius: 4,
            background: "#102544",
            border: "1px solid rgba(255,255,255,.08)",
            backdropFilter: "blur(12px)",
          }}
        >
          <Stack direction="row" spacing={2}>
            <TextField
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari Event..."
              fullWidth
              sx={{
                "& .MuiOutlinedInput-root": {
                  color: "#fff",
                  background: "#0B1D36",
                  borderRadius: 3,
                },

                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "rgba(255,255,255,.1)",
                },

                "& input::placeholder": {
                  color: "#94A3B8",
                  opacity: 1,
                },
              }}
            />

            {isSuperAdmin && (
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => {
                  resetForm();
                  setOpen(true);
                }}
                sx={{
                  px: 3,
                  borderRadius: 3,
                  fontWeight: 700,
                  textTransform: "none",
                  background:
                    "linear-gradient(135deg,#1E88E5,#42A5F5)",
                }}
              >
                Tambah
              </Button>
            )}

            <Button
              variant="outlined"
              startIcon={<PrintIcon />}
              onClick={() => window.print()}
              sx={{
                borderRadius: 3,
                textTransform: "none",
                color: "#42A5F5",
                borderColor: "#42A5F5",
              }}
            >
              Print
            </Button>
          </Stack>
        </Paper>

        {/* TABLE CARD */}
        <Paper
          elevation={0}
          sx={{
            p: 2.5,
            borderRadius: 4,
            background: "#102544",
            border: "1px solid rgba(255,255,255,.08)",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              mb: 2,
            }}
          >
            <EventIcon
              sx={{
                color: "#00E5B0",
                mr: 1,
              }}
            />

            <Typography
              sx={{
                color: "#fff",
                fontWeight: 700,
                fontSize: 18,
              }}
            >
              Daftar Event ({filtered.length})
            </Typography>
          </Box>

          <DataGrid
            rows={filtered}
            columns={columns}
            autoHeight
            disableRowSelectionOnClick
            sx={{
              border: 0,
              color: "#fff",

              "& .MuiDataGrid-columnHeaders": {
                backgroundColor: "#071428 !important",
                color: "#FFFFFF !important",
                borderBottom: "1px solid rgba(255,255,255,.08)",
              },

              "& .MuiDataGrid-columnHeader": {
                backgroundColor: "#071428 !important",
              },

              "& .MuiDataGrid-columnHeaderTitle": {
                color: "#FFFFFF",
                fontWeight: 700,
                fontSize: "14px",
              },

              "& .MuiDataGrid-cell": {
                color: "#FFFFFF",
                borderBottom: "1px solid rgba(255,255,255,.05)",
              },

              "& .MuiDataGrid-row": {
                backgroundColor: "#102544",
              },

              "& .MuiDataGrid-row:hover": {
                backgroundColor: "#17345f",
              },

              "& .MuiDataGrid-footerContainer": {
                backgroundColor: "#071428",
                color: "#fff",
              },
            }}
          />
        </Paper>

        {/* DIALOG */}
        <Dialog
          open={open}
          onClose={() => setOpen(false)}
          fullWidth
          maxWidth="sm"
        >
          <DialogTitle
            sx={{
              fontWeight: 700,
            }}
          >
            {editId ? "Edit Event" : "Tambah Event"}
          </DialogTitle>

          <DialogContent>
            <TextField
              fullWidth
              margin="normal"
              label="Nama Event"
              name="nama_event"
              value={formData.nama_event}
              error={!!errors.nama_event}
              helperText={errors.nama_event || ""}
              onChange={handleChange}
            />

            <TextField
              fullWidth
              margin="normal"
              label="Lokasi"
              name="lokasi"
              value={formData.lokasi}
              error={!!errors.lokasi}
              helperText={errors.lokasi || ""}
              onChange={handleChange}
            />

            <TextField
              fullWidth
              margin="normal"
              type="date"
              name="tanggal_event"
              value={formData.tanggal_event}
              error={!!errors.tanggal_event}
              helperText={errors.tanggal_event || ""}
              onChange={handleChange}
              InputLabelProps={{
                shrink: true,
              }}
            />

            <Stack direction="row" spacing={2}>
              <TextField
                fullWidth
                margin="normal"
                label="Nomor Awal"
                name="nomor_awal"
                value={formData.nomor_awal}
                error={!!errors.nomor_awal}
                helperText={errors.nomor_awal || ""}
                onChange={handleChange}
              />

              <TextField
                fullWidth
                margin="normal"
                label="Nomor Akhir"
                name="nomor_akhir"
                value={formData.nomor_akhir}
                error={!!errors.nomor_akhir}
                helperText={errors.nomor_akhir || ""}
                onChange={handleChange}
              />
            </Stack>

            <TextField
              fullWidth
              margin="normal"
              multiline
              rows={4}
              label="Deskripsi"
              name="deskripsi"
              value={formData.deskripsi}
              error={!!errors.deskripsi}
              helperText={errors.deskripsi || ""}
              onChange={handleChange}
            />
          </DialogContent>

          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setOpen(false)}>
              Batal
            </Button>

            <Button
              variant="contained"
              onClick={handleSave}
              sx={{
                background:
                  "linear-gradient(135deg,#1E88E5,#42A5F5)",
              }}
            >
              Simpan
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Box>
  );
}
