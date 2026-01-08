import {Router} from "express";
import foroscontroller from "../controllers/foroscontroller.js";
import validateToken from "../middleware/validateToken.js";


const routeforo = Router();

//Rutas de foros ////////////////////////////////////////////////

routeforo.get("/", validateToken,foroscontroller.obtenertodo);
routeforo.get("/:id", validateToken,foroscontroller.obteneruno);
routeforo.post("/", validateToken, foroscontroller.creartodoslosforos);
routeforo.put("/update/:id", validateToken, foroscontroller.actualizarforo);
routeforo.delete("/destroyed/:id", validateToken, foroscontroller.eliminarforo);

export default routeforo;