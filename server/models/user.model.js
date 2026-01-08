import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, "El nombre de usuario es obligatorio"],
      minlength: [3, "El nombre de usuario debe tener al menos 3 caracteres"],
    },
    apellido: {
      type: String,
      required: [true, "El apellido del usuario es obligatorio"],
      minlength: [3, "El apellido del usuario debe tener al menos 3 caracteres"],
    },
    email: {
      type: String,
      required: [true, "El correo es obligatorio"],
      unique: true,
    },
    password: {
      type: String,
      required: [true, "La contraseña es obligatoria"],
      minlength: [6, "La contraseña debe tener al menos 6 caracteres"],
    },
  },
  { timestamps: true }
);

// Campo virtual para confirmar contraseña (NO se guarda en BD)
userSchema
  .virtual("passwordConfirmation")
  .get(function () {
    return this._passwordConfirmation;
  })
  .set(function (value) {
    this._passwordConfirmation = value;
  });

// Validación personalizada antes de guardar
userSchema.pre("validate", function (next) {
  if (this.isNew && this.password !== this._passwordConfirmation) {
    this.invalidate("passwordConfirmation", "Las contraseñas no coinciden");
  }
  next();
});

// Encriptar contraseña antes de guardar
userSchema.pre('save',function(next){
    bcrypt.hash(this.password,10).then((ecnryptedPass)=> {
        this.password = ecnryptedPass;
        next();
    })
})


const User = mongoose.model("User", userSchema);
export default User;
