import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./views/Login";
import Registro from "./views/Registro.jsx";
import ForosList from "./views/ForoList.jsx";
import ForoDetail from "./views/ForoDetail.jsx";
import ForoCreate from "./views/ForoCreate.jsx";
import ForoEdit from "./views/ForoEdit.jsx";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        {/* Rutas públicas */}
        <Route path="/users/login" element={<Login />} />
        <Route path="/users/registro" element={<Registro />} />

        <Route path="/"element={<ProtectedRoute><ForosList /></ProtectedRoute>}/>
        <Route path="/foros"element={<ProtectedRoute><ForosList /></ProtectedRoute>}/>
        <Route path="/foros/nuevo"element={<ProtectedRoute><ForoCreate /></ProtectedRoute>}/>
        <Route path="/foros/:id"element={<ProtectedRoute><ForoDetail /></ProtectedRoute>}/>
        <Route path="/foros/editar/:id"element={<ProtectedRoute><ForoEdit /></ProtectedRoute>}/>
        <Route path="*" element={<Navigate to="/users/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
