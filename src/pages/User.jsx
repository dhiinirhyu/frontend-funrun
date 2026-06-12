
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
import PeopleIcon from "@mui/icons-material/People";
import MenuItem from "@mui/material/MenuItem";
import Swal from "sweetalert2";

export default function User() {
    const [users, setUsers] = useState([]);
    const [events, setEvents] = useState([]);
    const [search, setSearch] = useState("");
    const [open, setOpen] = useState(false);
    const [editId, setEditId] = useState(null);
    const [errors, setErrors] = useState({});

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "admin",
        event_id: "",
    });

    const token = localStorage.getItem("token");

    const loadData = async () => {
        try {

            const res = await axios.get(
                "http://127.0.0.1:8000/api/users",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            console.log(
                "USER RESPONSE",
                res.data.data
            );

            setUsers(
                (res.data.data || []).map((user) => ({
                    ...user,
                    event_name:
                        user.event?.nama_event || "-",
                }))
            );

        } catch (e) {

            console.error(e);

            Swal.fire({
                icon: "error",
                title: "Gagal",
                text: "Gagal mengambil data user",
            });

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

            console.log("EVENT RESPONSE", res.data);

            setEvents(res.data.data || []);

        } catch (error) {

            console.error(error);

        }
    };

    useEffect(() => {
        loadData();
        loadEvents();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const resetForm = () => {
        setEditId(null);

        setFormData({
            name: "",
            email: "",
            password: "",
            role: "admin",
            event_id: "",
        });

        setErrors({});
    };

    const handleSave = async () => {

        try {

            const newErrors = {};

            if (!formData.name.trim()) {
                newErrors.name = "Nama wajib diisi";
            }

            if (!formData.email.trim()) {
                newErrors.email = "Email wajib diisi";
            }

            if (
                !editId &&
                !formData.password.trim()
            ) {
                newErrors.password =
                    "Password wajib diisi";
            }

            if (
                Object.keys(newErrors).length > 0
            ) {
                setErrors(newErrors);
                return;
            }

            setErrors({});

            if (editId) {

                await axios.put(
                    `http://127.0.0.1:8000/api/users/${editId}`,
                    formData,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

            } else {

                await axios.post(
                    "http://127.0.0.1:8000/api/users",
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
                    ? "User berhasil diupdate"
                    : "User berhasil ditambahkan",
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

        setFormData({
            name: row.name || "",
            email: row.email || "",
            password: "",
            role: row.role || "admin",
            event_id: row.event_id || "",
        });

        setOpen(true);
    };

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: "Hapus Event?",
            text: "Data tidak dapat dikembalikan",
            icon: "warning",
            showCancelButton: true,
        });

        if (!result.isConfirmed) return;

        await axios.delete(
            `http://127.0.0.1:8000/api/users/${id}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        loadData();
        Swal.fire("Berhasil", "Event dihapus", "success");
    };

    const filtered = useMemo(
        () =>
            users.filter(
                (x) =>
                    x.name
                        ?.toLowerCase()
                        .includes(search.toLowerCase()) ||
                    x.email
                        ?.toLowerCase()
                        .includes(search.toLowerCase())
            ),
        [users, search]
    );

    const columns = [
        {
            field: "name",
            headerName: "Nama",
            flex: 1,
        },
        {
            field: "email",
            headerName: "Email",
            flex: 1.5,
        },
        {
            field: "role",
            headerName: "Role",
            flex: 1,
        },

        {
            field: "event_name",
            headerName: "Event",
            flex: 1.5,
        },

        {
            field: "action",
            headerName: "Action",
            width: 140,
            renderCell: (p) => (
                <>
                    <IconButton
                        onClick={() => handleEdit(p.row)}
                    >
                        <EditIcon
                            sx={{ color: "#00E5B0" }}
                        />
                    </IconButton>

                    <IconButton
                        onClick={() =>
                            handleDelete(p.row.id)
                        }
                    >
                        <DeleteIcon
                            sx={{ color: "#ff6b6b" }}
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
                        }}
                    >
                        User Management
                    </Typography>

                    <Typography
                        sx={{
                            color: "#94A3B8",
                        }}
                    >
                        Kelola seluruh user sistem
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
                            placeholder="Cari Nama atau Email..."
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
                        <PeopleIcon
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
                            Daftar User ({filtered.length})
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
                        {editId ? "Edit User" : "Tambah User"}
                    </DialogTitle>

                    <DialogContent>
                        <TextField
                            fullWidth
                            margin="normal"
                            label="Nama"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                        />

                        <TextField
                            fullWidth
                            margin="normal"
                            label="Email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                        />

                        <TextField
                            fullWidth
                            margin="normal"
                            label="Password"
                            name="password"
                            type="password"
                            value={formData.password}
                            onChange={handleChange}
                        />

                        <TextField
                            select
                            fullWidth
                            margin="normal"
                            label="Role"
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                        >
                            <MenuItem value="admin">
                                Admin
                            </MenuItem>

                            <MenuItem value="admin_view">
                                Admin View
                            </MenuItem>

                            <MenuItem value="super_admin">
                                Super Admin
                            </MenuItem>
                        </TextField>

                        <TextField
                            select
                            fullWidth
                            margin="normal"
                            label="Event"
                            name="event_id"
                            value={formData.event_id}
                            onChange={handleChange}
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
        </Box >
    );
}
