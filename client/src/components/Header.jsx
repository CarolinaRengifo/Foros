import { Link, useNavigate } from "react-router-dom";
import style from "../css/header.module.css";

const Header = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/users/login");
  };

  return (
    <nav className={style.header}>
      <h1>Foros</h1>

      <div className={style.links}>
        {token && (
          <>
            <Link to="/foros">Todos los foros</Link>
            <Link to="/foros/nuevo">Agregar foro</Link>
            <button onClick={handleLogout} className={style.logoutBtn}>Logout</button>
          </>
        )}
      </div>

      <div className={style.actions}>
        {!token ? (
          <>
            <Link to="/users/login">Login</Link>
            <Link to="/users/registro">Registro</Link>
          </>
        ) : null}
      </div>
    </nav>
  );
};

export default Header;
