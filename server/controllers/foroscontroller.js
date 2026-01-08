import Foros from "../models/foros.model.js";

const foroscontroller = {
  //  Obtener todos los foros
  obtenertodo: async (req, res) => {
    try {
      const allforos = await Foros.find();
      return res.status(200).json(allforos);
    } catch (error) {
      return res.status(400).json({ message: "Error al obtener los foros", error });
    }
  },

  // Crear un foro
  creartodoslosforos: async (req, res) => {
    console.log("Body recibido en backend:", req.body);
    const { titulo, descripcion, categoria, autor } = req.body;

    try {
      if (!titulo || !descripcion) {
        return res.status(400).json({ message: "Título y descripción son obligatorios" });
      }

      const newForo = await Foros.create({ titulo, descripcion, categoria, autor });
      return res.status(201).json(newForo);
    } catch (error) {
      const messages = {};

      if (error.name === "ValidationError") {
        Object.keys(error.errors).forEach((key) => {
          messages[key] = error.errors[key].message;
        });
      }

      if (error.code === 11000) {
        messages["titulo"] = "El título ya existe en la base de datos";
      }

      return res.status(400).json({ error: messages });
    }
  },

  //  Obtener un foro por ID
  obteneruno: async (req, res) => {
    const { id } = req.params;
    try {
      const unForo = await Foros.findById(id);

      if (!unForo) {
        return res.status(404).json({ message: "El foro no existe" });
      }

      return res.status(200).json(unForo);
    } catch (error) {
      return res.status(400).json({ message: "Error al obtener el foro", error });
    }
  },

  //  Eliminar un foro
  eliminarforo: async (req, res) => {
    const { id } = req.params;
    try {
      const eliminarForo = await Foros.findByIdAndDelete(id);

      if (!eliminarForo) {
        return res.status(404).json({ message: "El foro no existe" });
      }

      return res.status(200).json({ message: "Foro eliminado correctamente", eliminarForo });
    } catch (error) {
      return res.status(400).json({ message: "Error al eliminar el foro", error });
    }
  },

  //  Actualizar un foro
  actualizarforo: async (req, res) => {
    const { id } = req.params;
    const { titulo, descripcion, categoria, autor } = req.body;

    const dataToUpdate = {};

    if (titulo) dataToUpdate.titulo = titulo;
    if (descripcion) dataToUpdate.descripcion = descripcion;
    if (categoria) dataToUpdate.categoria = categoria;
    if (autor) dataToUpdate.autor = autor;

    try {
      const actualizarForo = await Foros.findByIdAndUpdate(id, dataToUpdate, {
        new: true,
        runValidators: true,
      });

      if (!actualizarForo) {
        return res.status(404).json({ message: "El foro no existe" });
      }

      return res.status(200).json(actualizarForo);
    } catch (error) {
      const messages = {};

      if (error.name === "ValidationError") {
        Object.keys(error.errors).forEach((key) => {
          messages[key] = error.errors[key].message;
        });
      }

      if (error.code === 11000) {
        messages["titulo"] = "El título ya existe en la base de datos";
      }

      return res.status(400).json({ error: messages });
    }
  },
};

export default foroscontroller;
