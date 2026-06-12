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
  MenuItem,
} from "@mui/material";

import { DataGrid } from "@mui/x-data-grid";

import AddIcon from "@mui/icons-material/Add";
import PrintIcon from "@mui/icons-material/Print";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import GroupsIcon from "@mui/icons-material/Groups";

import Swal from "sweetalert2";

export default function Peserta() {
  const [peserta, setPeserta] = useState([]);
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);

  const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    nama_peserta: "",
    no_hp: "",
    nomor_peserta: "",
    event_id: "",
  });

  const [errors, setErrors] = useState({});

  const loadData = async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/api/peserta"
      );

      setPeserta(res.data.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  const loadEvents = async () => {
    try {

      const res = await axios.get(
        "http://127.0.0.1:8000/api/events",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("EVENT RESPONSE =", res.data);

      setEvents(res.data.data || []);

    } catch (err) {

      console.log("EVENT ERROR =", err);

    }
  };

  useEffect(() => {
    loadData();
    loadEvents();
  }, []);

  const resetForm = () => {
    setEditId(null);

    setFormData({
      nama_peserta: "",
      no_hp: "",
      nomor_peserta: "",
      event_id: "",
    });
  };

  const handleSave = async () => {
    try {

      const newErrors = {};

      // Validasi Nama
      if (!formData.nama_peserta?.trim()) {
        newErrors.nama_peserta =
          "Nama peserta wajib diisi";
      }

      // Validasi No HP
      if (!formData.no_hp?.trim()) {
        newErrors.no_hp =
          "Nomor HP wajib diisi";
      }
      else if (!/^[0-9]+$/.test(formData.no_hp)) {
        newErrors.no_hp =
          "Nomor HP hanya boleh angka";
      }
      else if (formData.no_hp.length < 10) {
        newErrors.no_hp =
          "Nomor HP minimal 10 digit";
      }

      // Validasi Nomor Peserta
      if (!formData.nomor_peserta) {
        newErrors.nomor_peserta =
          "Nomor peserta wajib diisi";
      }

      // Validasi Event
      if (!formData.event_id) {
        newErrors.event_id =
          "Silakan pilih event";
      }

      // Cek nomor peserta sudah digunakan
      const nomorSudahDipakai = peserta.some(
        (p) =>
          Number(p.event_id) === Number(formData.event_id) &&
          Number(p.nomor_peserta) === Number(formData.nomor_peserta) &&
          p.id !== editId
      );

      if (nomorSudahDipakai) {
        newErrors.nomor_peserta =
          "Nomor peserta sudah digunakan";
      }

      // Jika ada error
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }

      // Bersihkan error
      setErrors({});

      // Simpan Data
      if (editId) {
        await axios.put(
          `http://127.0.0.1:8000/api/peserta/${editId}`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      } else {
        await axios.post(
          "http://127.0.0.1:8000/api/peserta",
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
          ? "Data peserta berhasil diupdate"
          : "Data peserta berhasil ditambahkan",
        timer: 1500,
        showConfirmButton: false,
      });

      setOpen(false);
      resetForm();
      loadData();

    } catch (err) {

      console.log(err);

      Swal.fire({
        icon: "error",
        title: "Gagal Menyimpan",
        text:
          err?.response?.data?.message ||
          "Terjadi kesalahan",
      });

    }
  };


  const handleEdit = (row) => {
    setEditId(row.id);

    setFormData({
      nama_peserta: row.nama_peserta,
      no_hp: row.no_hp,
      nomor_peserta: row.nomor_peserta,
      event_id: row.event_id,
    });
    setOpen(true);
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Hapus Peserta?",
      text: "Data tidak dapat dikembalikan",
      icon: "warning",
      showCancelButton: true,
    });

    if (!result.isConfirmed) return;

    await axios.delete(
      `http://127.0.0.1:8000/api/peserta/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    Swal.fire(
      "Berhasil",
      "Peserta berhasil dihapus",
      "success"
    );

    loadData();
  };

  const filtered = useMemo(
    () =>
      peserta.filter(
        (x) =>
          x.nama_peserta
            ?.toLowerCase()
            .includes(search.toLowerCase()) ||
          x.no_hp
            ?.toLowerCase()
            .includes(search.toLowerCase()) ||
          String(x.nomor_peserta).includes(search)
      ),
    [peserta, search]
  );

  const columns = [
    {
      field: "nama_peserta",
      headerName: "Nama Peserta",
      flex: 1.5,
    },

    {
      field: "no_hp",
      headerName: "No HP",
      flex: 1,
    },

    {
      field: "nomor_peserta",
      headerName: "Bib Number",
      flex: 1,
    },

    {
      field: "event",
      headerName: "Event",
      flex: 1.5,
      renderCell: (params) =>
        params.row.event?.nama_event || "-",
    },

    {
      field: "action",
      headerName: "Action",
      width: 140,

      renderCell: (params) => (
        <>
          <IconButton
            onClick={() =>
              handleEdit(params.row)
            }
          >
            <EditIcon
              sx={{
                color: "#00E5B0",
              }}
            />
          </IconButton>

          <IconButton
            onClick={() =>
              handleDelete(params.row.id)
            }
          >
            <DeleteIcon
              sx={{
                color: "#ff6b6b",
              }}
            />
          </IconButton>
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
            Participant Management
          </Typography>

          <Typography
            sx={{
              color: "#94A3B8",
              fontSize: 15,
            }}
          >
            Kelola seluruh peserta Fun Run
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
            border:
              "1px solid rgba(255,255,255,.08)",
            backdropFilter: "blur(12px)",
          }}
        >
          <Stack direction="row" spacing={2}>
            <TextField
              fullWidth
              placeholder="Cari Peserta..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              sx={{
                "& .MuiOutlinedInput-root": {
                  color: "#fff",
                  background: "#0B1D36",
                  borderRadius: 3,
                },

                "& .MuiOutlinedInput-notchedOutline":
                {
                  borderColor:
                    "rgba(255,255,255,.1)",
                },

                "& input::placeholder": {
                  color: "#94A3B8",
                  opacity: 1,
                },
              }}
            />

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

        {/* TABLE */}
        <Paper
          elevation={0}
          sx={{
            p: 2.5,
            borderRadius: 4,
            background: "#102544",
            border:
              "1px solid rgba(255,255,255,.08)",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              mb: 2,
            }}
          >
            <GroupsIcon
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
              Daftar Peserta ({filtered.length})
            </Typography>
          </Box>

          <DataGrid
            rows={filtered}
            columns={columns}
            autoHeight
            getRowId={(row) => row.id}
            disableRowSelectionOnClick
            sx={{
              border: 0,
              color: "#fff",

              "& .MuiDataGrid-columnHeaders":
              {
                backgroundColor:
                  "#071428 !important",
                color:
                  "#FFFFFF !important",
              },

              "& .MuiDataGrid-columnHeader":
              {
                backgroundColor:
                  "#071428 !important",
              },

              "& .MuiDataGrid-columnHeaderTitle":
              {
                color: "#fff",
                fontWeight: 700,
              },

              "& .MuiDataGrid-cell": {
                color: "#fff",
                borderBottom:
                  "1px solid rgba(255,255,255,.05)",
              },

              "& .MuiDataGrid-row": {
                backgroundColor:
                  "#102544",
              },

              "& .MuiDataGrid-row:hover": {
                backgroundColor:
                  "#17345f",
              },

              "& .MuiDataGrid-footerContainer":
              {
                backgroundColor:
                  "#071428",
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
          <DialogTitle>
            {editId
              ? "Edit Peserta"
              : "Tambah Peserta"}
          </DialogTitle>

          <DialogContent>
            <TextField
              fullWidth
              margin="normal"
              label="Nama Peserta"
              value={formData.nama_peserta}
              error={!!errors.nama_peserta}
              helperText={errors.nama_peserta || ""}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  nama_peserta: e.target.value,
                })
              }
            />

            <TextField
              fullWidth
              margin="normal"
              label="No HP"
              value={formData.no_hp}
              error={!!errors.no_hp}
              helperText={errors.no_hp || ""}
              inputProps={{
                maxLength: 15,
                inputMode: "numeric",
                pattern: "[0-9]*",
              }}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  no_hp: e.target.value.replace(/\D/g, ""),
                })
              }
            />

            <TextField
              fullWidth
              margin="normal"
              type="number"
              label="Nomor Peserta"
              value={formData.nomor_peserta}
              error={!!errors.nomor_peserta}
              helperText={errors.nomor_peserta || ""}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  nomor_peserta: e.target.value,
                })
              }
            />

            <TextField
              select
              fullWidth
              margin="normal"
              label="Event"
              value={formData.event_id}
              error={!!errors.event_id}
              helperText={errors.event_id || ""}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  event_id: e.target.value,
                })
              }
            >
              {events.length > 0 ? (
                events.map((ev) => (
                  <MenuItem
                    key={ev.id}
                    value={ev.id}
                  >
                    {ev.nama_event}
                    {" | "}
                    {ev.nomor_awal}
                    -
                    {ev.nomor_akhir}
                  </MenuItem>
                ))
              ) : (
                <MenuItem disabled>
                  Tidak ada event
                </MenuItem>
              )}
            </TextField>
          </DialogContent>

          <DialogActions sx={{ p: 2 }}>
            <Button
              onClick={() =>
                setOpen(false)
              }
            >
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