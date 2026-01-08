import jwt from "jsonwebtoken";

const SECRET = process.env.SECRET;

const validateToken = (req, res, next) => {
  const token = req.header("token_user");

  if (!token) {
    console.error("No se recibió ningún token.");
    return res.status(401).json({ error: "Token requerido" });
  }

  try {
    console.log("Token recibido:", token);
    const verified = jwt.verify(token, SECRET);
    req.user = verified;
    console.log("Token verificado correctamente:", verified);
    next();
  } catch (error) {
    console.error("Error al verificar token:", error.message);
    return res.status(401).json({ error: "Token inválido o expirado" });
  }
};

export default validateToken;
