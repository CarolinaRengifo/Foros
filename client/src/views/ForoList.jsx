import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import style from "../css/List.module.css";

const ForosList = () => {
  const [foros, setForos] = useState([]);
  const [error, setError] = useState("");
  const [usuario, setUsuario] = useState({ nombre: "", apellido: "" });

  // Cargar usuario desde localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUsuario({
          nombre: parsedUser.nombre || "",
          apellido: parsedUser.apellido || "",
        });
      } catch (err) {
        console.error("Error al leer el usuario del localStorage:", err);
      }
    }
  }, []);

  // Obtener los foros
  const fetchForos = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/foros", {
        headers: {
          token_user: localStorage.getItem("token"),
          Accept: "application/json",
        },
      });

      const data = res.data;
      if (Array.isArray(data)) {
        setForos(data);
      } else if (Array.isArray(data.foros)) {
        setForos(data.foros);
      } else {
        setForos([]);
      }
    } catch (err) {
      console.error(err);
      setError("Error al cargar los foros");
    }
  };

  useEffect(() => {
    fetchForos();
  }, []);

  //  Eliminar foro
  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar foro?")) return;
    try {
      await axios.delete(`http://localhost:8080/api/foros/destroyed/${id}`, {
        headers: {
          token_user: localStorage.getItem("token"),
          Accept: "application/json",
        },
      });
      setForos((prevForos) => prevForos.filter((f) => f._id !== id));
      alert("Foro eliminado correctamente");
    } catch (err) {
      console.error(err);
      alert("Error al eliminar el foro");
    }
  };

  return (
    <div className={style.foro}>
      <p className={style.welcome}>
        {usuario.nombre
          ? `Bienvenido de vuelta, ${usuario.nombre} ${usuario.apellido}`
          : "Bienvenido de vuelta"}
      </p>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {Array.isArray(foros) && foros.length > 0 ? (
        <table className={style.table}>
          <thead>
            <tr>
              <th>Título</th>
              <th>Autor</th>
              <th>Categoría</th>
              <th>Descripción</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {foros.map((f) => (
              <tr key={f._id}>
                <td>{f.titulo}</td>
                <td>
                  {f.creador?.nombre} {f.creador?.apellido}
                </td>
                <td>{f.categoria}</td>
                <td>{f.descripcion}</td>
                <td className={style.actions}>
                  <Link to={`/foros/${f._id}`} className={style.viewBtn}>
                    Ver
                  </Link>
                  <Link to={`/foros/editar/${f._id}`} className={style.editBtn}>
                    Editar
                  </Link>
                  <button
                    onClick={() => handleDelete(f._id)}
                    className={style.deleteBtn}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No hay foros disponibles.</p>
      )}
    </div>
  );
};


export default ForosList;
