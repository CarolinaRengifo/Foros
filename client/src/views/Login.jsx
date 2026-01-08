import { useState } from "react";
import { useNavigate } from "react-router-dom";
import style from "../css/Login.module.css";
import axios from "axios";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    setError("");

    const { email, password } = formData;

    // Validaciones front
    if (!email || !password) {
      setError("Todos los campos son obligatorios.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:8080/api/users/ingreso", { email, password });
      localStorage.setItem("token", res.data.token);
      console.log("Token enviado:", localStorage.getItem("token"));
      navigate("/"); // redirige a la página principal
    } catch (err) {
      setError(err.response?.data?.msg || "Error en el login");
    }
  };

  return (
    <div className={style.Login}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className={style.form}>
        <input name="email"placeholder="Correo"type="email"value={formData.email}onChange={handleChange}/>
        {submitted && !formData.email && <p className={style.validation}>Por favor ingresa correo</p>}

        <input name="password"placeholder="Contraseña"type="password"value={formData.password}onChange={handleChange}/>
        {submitted && !formData.password && <p className={style.validation}>Por favor ingresa contraseña</p>}

        <button type="submit">Ingresar</button>
      </form>

      {error && <p style={{ color: "red", marginTop: 10 }}>{error}</p>}
    </div>
  );
};

export default Login;
