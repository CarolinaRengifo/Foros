import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import style from "../css/Detail.module.css";

const ForoDetail = () => {
  const { id } = useParams();
  const [foro, setForo] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/foros/${id}`, {
        headers: { token_user: localStorage.getItem("token") },
      })
      .then((res) => setForo(res.data))
      .catch(() => navigate("/"));
  }, [id, navigate]);

  if (!foro) return <div>Cargando...</div>;

  return (
    <div className={style.detail}>
      <h1>{foro.titulo}</h1>
      <p> Foro Creador por: </p>
      <p>{foro.autor}</p>
      <p>Categoría: </p>
      <p>{foro.categoria}</p>
      <p>Descripcion</p>
      <p>{foro.descripcion}</p>
      <button onClick={() => navigate(-1)}>Volver</button>
    </div>
  );
};

export default ForoDetail;
