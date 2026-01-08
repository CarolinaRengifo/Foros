import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import toConnectToBd from "./config/database.js";
import routeuser from "./routes/routeuser.js";
import routeforo from "./routes/routeforo.js";



// Configuraciones
dotenv.config();

//Declaracion de express y del puerto
const app = express();
const PORT = process.env.PORT;


//Middlewares
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));


//Conexion de Base de datos
toConnectToBd()

//rutas
app.use("/api/users", routeuser);
app.use("/api/foros", routeforo);

//Servidor
app.listen(PORT,()=>{
    console.log(`The server is running on port ${PORT}`)
});