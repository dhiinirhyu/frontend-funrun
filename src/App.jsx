import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Event from "./pages/Event";
import Peserta from "./pages/Peserta";
import RegisterPeserta from "./pages/RegisterPeserta";
import User from "./pages/User";
import ViewPeserta from "./pages/ViewPeserta";
import DisplayNumber from "./pages/DisplayNumber";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route
          path="/"
          element={<LandingPage />}
        />

        <Route
          path="/user"
          element={<User />}
        />

        <Route
          path="/view-peserta"
          element={<ViewPeserta />}
        />

        <Route
          path="/display-number"
          element={<DisplayNumber />}
        />

        <Route
          path="/register"
          element={<RegisterPeserta />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        {/* Admin */}
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/event"
          element={<Event />}
        />

        <Route
          path="/peserta"
          element={<Peserta />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;