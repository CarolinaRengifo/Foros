import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import style from "../css/Edit.module.css";

const ForoEdit = () => {
  const { id } = useParams();
  const [form, setForm] = useState({ titulo: "", descripcion: "", categoria: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/foros/${id}`, {
        headers: { token_user: localStorage.getItem("token") },
      })
      .then((res) =>
        setForm({
          titulo: res.data.titulo,
          descripcion: res.data.descripcion,
          categoria: res.data.categoria || "",
        })
      )
      .catch(() => navigate("/"));
  }, [id, navigate]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    setError("");

    if (!form.titulo || !form.descripcion) {
      setError("Título y descripción son obligatorios");
      return;
    }

    try {
      await axios.put(`http://localhost:8080/api/foros/update/${id}`, form, {
        headers: { token_user: localStorage.getItem("token") },
      });
      navigate("/foros");
    } catch (err) {
      console.error(err);
      setError("Error al guardar los cambios");
    }
  };

  return (
    <div className={style.container}>
      <h1>Editar foro</h1>
      <form onSubmit={handleSubmit}>
        <input name="titulo" value={form.titulo} onChange={handleChange} placeholder="Título" />
        {submitted && !form.titulo && <p>El título es obligatorio</p>}

        <textarea
          name="descripcion"
          value={form.descripcion}
          onChange={handleChange}
          placeholder="Descripción"
        />
        {submitted && !form.descripcion && <p>La descripción es obligatoria</p>}

        <input name="categoria" value={form.categoria} onChange={handleChange} placeholder="Categoría" />

        <button type="submit">Guardar</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default ForoEdit;
