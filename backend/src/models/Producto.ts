import mongoose from 'mongoose';

// esquema del producto, incluye stock e imagen
const productoSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: [true, 'El nombre es obligatorio'], trim: true, minlength: 3 },
    categoria: { type: String, required: [true, 'La categoría es obligatoria'], trim: true },
    precio: { type: Number, required: [true, 'El precio es obligatorio'], min: [0, 'El precio no puede ser negativo'] },
    stock: { type: Number, required: [true, 'El stock es obligatorio'], min: [0, 'El stock no puede ser negativo'], default: 0 },
    descripcion: { type: String, trim: true, default: '' },
    imagen: { type: String, trim: true, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('Producto', productoSchema);
