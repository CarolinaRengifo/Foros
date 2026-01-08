import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import style from "../css/Create.module.css";

const ForoCreate = () => {
  const [form, setForm] = useState({
    titulo: "",
    descripcion: "",
    categoria: "",
    autor: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    setError("");

    if (!form.titulo || !form.descripcion || !form.categoria || !form.autor) {
      setError("Todos los campos son obligatorios");
    return;
    }
    axios.post('http://localhost:8080/api/foros', form, {headers : {token_user: localStorage.getItem("token")}} ).then(
      response => {
        navigate("/");
      }
    ).catch( e => {
      if(e.status ==401){
        navigate("/login");
    }
    } )

  };

  return (
    <div className={style.formContainer}>
      <h1>Agregar nuevo foro</h1>
      <form onSubmit={handleSubmit}>
        <input
          name="titulo"
          value={form.titulo}
          onChange={handleChange}
          placeholder="Título"
        />
        {submitted && !form.titulo && <p>El título es obligatorio</p>}

        <textarea
          name="descripcion"
          value={form.descripcion}
          onChange={handleChange}
          placeholder="Descripción"
        />
        {submitted && !form.descripcion && <p>La descripción es obligatoria</p>}

        <input
          name="categoria"
          value={form.categoria}
          onChange={handleChange}
          placeholder="Categoría"
        />

        <input
          name="autor"
          value={form.autor}
          onChange={handleChange}
          placeholder="Autor"
        />

        <button type="submit">Agregar</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default ForoCreate;
