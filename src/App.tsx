import { BrowserRouter, Routes, Route } from "react-router-dom";

// pages
import Beranda from "./pages/Beranda";
import Seminar from "./pages/Concert";
import Competition from "./pages/League";
import Talkshow from "./pages/JustPlay";
import Workshop from "./pages/Workshop";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/dashboard/Dashboard";

// dashboard pages
import CategoryIndex from "./pages/Kategori/CategoryIndex";
import CategoryCreate from "./pages/Kategori/CategoryCreate";
import CategoryEdit from "./pages/Kategori/CategoryEdit";

//event
import EventIndex from "./pages/event/EventIndex";
import EventCreate from "./pages/event/EventCreate";
import EventEdit from "./pages/event/EventEdit";

//pembicara
import PembicaraCreate from "./pages/pembicara/PembicaraCreate"; 
import PembicaraIndex from "./pages/pembicara/PembicaraIndex";
import PembicaraEdit from "./pages/pembicara/PembicaraEdit";

// layout
import MainLayout from "./layout/MainLayout";
import AuthLayout from "./layout/AuthLayout";
import DashboardLayout from "./layout/DashboardLayout";

// route
import ProtectedRoute from "./route/ProtectedRoute";
import Biodata from "./pages/bio/Biodata";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= MAIN ================= */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Beranda />} />
          <Route path="/league" element={<Competition />} />
          <Route path="/concert" element={<Seminar />} />
          <Route path="/workshop" element={<Workshop />} />
          <Route path="/justplay" element={<Talkshow />} />
        </Route>

        {/* ================= AUTH ================= */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* ================= PROTECTED ================= */}
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>

            {/* Dashboard */}
            <Route path="/dashboard" element={<Dashboard />} />

            {/* Category */}
            <Route path="/dashboard/kategori" element={<CategoryIndex />} />
            <Route path="/dashboard/kategori/create" element={<CategoryCreate />} />
            <Route path="/dashboard/kategori/edit/:id" element={<CategoryEdit />} />

            {/* Event */}
            <Route path="/dashboard/event" element={<EventIndex />} />
            <Route path="/dashboard/event/create" element={<EventCreate />} />
            <Route path="/dashboard/event/edit/:id" element={<EventEdit />} />

            {/* Pembicara */}
            <Route path="/dashboard/pembicara" element={<PembicaraIndex />} />
            <Route path="/dashboard/pembicara/create" element={<PembicaraCreate />} />
            <Route path="/dashboard/pembicara/edit/:id" element={<PembicaraEdit />} />


            {/* Biodata */}
            <Route path="/dashboard/biodata" element={<Biodata />} />

          </Route>
        </Route>
          
      </Routes>
    </BrowserRouter>
  );
}

export default App;