import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();
const SECRET = process.env.SECRET;

const userController = {
  // Obtener todos los usuarios
  getAll: async (req, res) => {
    try {
      const allusers = await User.find();
      return res.status(200).json(allusers);
    } catch (error) {
      return res.status(400).json(error);
    }
  },

  // Registrar usuario
  registrarUsuario: async (req, res) => {
    const { nombre, apellido, email, password, passwordConfirmation } = req.body;

    if (!nombre || !apellido || !email || !password || !passwordConfirmation) {
      return res.status(400).json({ msg: "Todos los campos son obligatorios" });
    }

    if (password !== passwordConfirmation) {
      return res.status(400).json({ msg: "Las contraseñas no coinciden" });
    }

    try {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ msg: "El correo ya está registrado" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const newUser = new User({
        nombre,
        apellido,
        email,
        password: hashedPassword,
        passwordConfirmation: passwordConfirmation
      });

      await newUser.save();

      const tokenData = {
        id: newUser._id,
        email: newUser.email,
        nombre: newUser.nombre,
      };

      const token = jwt.sign(tokenData, SECRET, { expiresIn: "1h" });

      return res.status(201).json({
        msg: "Usuario registrado correctamente",
        token,
        usuario: {
          id: newUser._id,
          nombre: newUser.nombre,
          apellido: newUser.apellido,
          email: newUser.email,
        },
      });
    } catch (error) {
      console.error("Error al registrar usuario:", error);
      return res.status(500).json({ msg: "Error en el servidor" });
    }
  },

  // Ingresar usuario
  ingresarUsuario: async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ msg: "Todos los campos son obligatorios" });
      }

      const currentUser = await User.findOne({ email });
      if (!currentUser) {
        return res.status(400).json({ msg: "El email no existe" });
      }

      const bcryptResponse = await bcrypt.compare(password, currentUser.password);
      if (!bcryptResponse) {
        return res.status(400).json({ msg: "La contraseña es incorrecta" });
      }

      const payload = {
        id: currentUser._id,
        nombre: currentUser.nombre,
        apellido: currentUser.apellido,
        email: currentUser.email,
      };

      const token = jwt.sign(
      { id: currentUser._id, nombre: currentUser.nombre }, process.env.SECRET,{ expiresIn: "1h" }
      );

      return res.status(200).json({
        msg: "Inicio de sesión exitoso",
        token,
        usuario: payload,
      });
    } catch (error) {
      return res.status(500).json({
        msg: "Error al iniciar sesión",
        error: error.message,
      });
    }
  },
};

export default userController;
