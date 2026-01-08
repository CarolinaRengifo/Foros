import { useState } from "react";
import { useNavigate } from "react-router-dom";
import style from "../css/Registro.module.css";
import axios from "axios";

const Registro = () => {
  const [formData, setFormData] = useState({ nombre: "", apellido: "", correo: "", contraseña: "", confirmar: "" });
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    setError("");

    const { nombre, apellido, correo, contraseña, confirmar } = formData;

    if (!nombre || !apellido || !correo || !contraseña) {
      setError("Todos los campos son obligatorios.");
      return;
    }
    if (contraseña.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }
    if (contraseña !== confirmar) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:8080/api/users/registro", { 
        nombre, 
        apellido, 
        email:correo, 
        password: contraseña, 
        passwordConfirmation: confirmar 
      });
      localStorage.setItem("token", res.data.token);
      navigate("/"); 
    } catch (err) {
      setError(err.response?.data?.msg || "Error en el registro");
    }
  };

  return (
    <div className={style.Registro}>
      <h2>Registro</h2>
      <form onSubmit={handleSubmit} className={style.form}>
        <input name="nombre" placeholder="Nombre" value={formData.nombre} onChange={handleChange} />
        {submitted && !formData.nombre && <p className={style.validation}>ingresa nombre</p>}

        <input name="apellido" placeholder="Apellido" value={formData.apellido} onChange={handleChange} />
        {submitted && !formData.apellido && <p className={style.validation}>ingresa apellido</p>}

        <input name="correo" placeholder="Correo" type="email" value={formData.correo} onChange={handleChange} />
        {submitted && !formData.correo && <p className={style.validation}>ingresa correo</p>}

        <input name="contraseña" placeholder="Contraseña" type="password" value={formData.contraseña} onChange={handleChange} />
        {submitted && formData.contraseña && formData.contraseña.length < 6 && (
          <p className={style.validation}>La contraseña debe tener al menos 6 caracteres</p>
        )}

        <input name="confirmar" placeholder="Confirmar contraseña" type="password" value={formData.confirmar} onChange={handleChange} />
        {submitted && formData.contraseña !== formData.confirmar && <p className={style.validation}>Las contraseñas no coinciden</p>}

        <button type="submit">Registrar</button>
      </form>

      {error && <p style={{ color: "red", marginTop: 10 }}>{error}</p>}
    </div>
  );
};

export default Registro;