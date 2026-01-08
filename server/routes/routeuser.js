import {Router} from "express";
import usercontroller from "../controllers/usercontroller.js";

const routeuser = Router();

// Rutas de usuarios ////////////////////////////////////////////////

routeuser.get("/", usercontroller.getAll);
routeuser.post("/registro", usercontroller.registrarUsuario);
routeuser.post("/ingreso", usercontroller.ingresarUsuario);

export default routeuser;