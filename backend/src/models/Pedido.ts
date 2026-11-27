import mongoose from 'mongoose';

// estados que puede tener un pedido
export const ESTADOS = ['pendiente', 'pagado', 'enviado', 'entregado', 'cancelado'];

const pedidoSchema = new mongoose.Schema(
  {
    // referencia al usuario que hizo el pedido
    usuario: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    // cada item guarda el nombre y el precio del momento de la compra
    items: [
      {
        producto: { type: mongoose.Schema.Types.ObjectId, ref: 'Producto', required: true },
        nombre: { type: String, required: true },
        precio: { type: Number, required: true },
        cantidad: { type: Number, required: true, min: 1 },
      },
    ],
    total: { type: Number, required: true },
    estado: { type: String, enum: ESTADOS, default: 'pendiente' },
  },
  { timestamps: true }
);

export default mongoose.model('Pedido', pedidoSchema);
