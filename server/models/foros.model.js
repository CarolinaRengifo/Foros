import mongoose from "mongoose";

const forosSchema = mongoose.Schema({

    titulo: {
        type: String,
        required: [true,"El titulo es obligatorio"],
        // El titulo debe tener al menos 5 caracteres
        minlength: [5, "El titulo debe tener al menos 5 caracteres"]
    },
    descripcion: {
        type: String,
        required: [true, "La descripcion es obligatoria"],
        // La descripcion debe tener al menos 10 caracteres
        minlength: [10, "La descripcion debe tener al menos 10 caracteres"]   
    },
    categoria: {
        type: String,
        required: [true, "La categoria es obligatoria"],
        // La categoria debe tener al menos 10 caracteres
        minlength: [5, "La categoria debe tener al menos 5 caracteres"]

    },
    autor: {
        type: String,
        required: [true, "El autor es obligatorio"],
    } 
},
    {timestamps: true}
);

const Foros = mongoose.model("foros", forosSchema);

export default Foros;