// cada linea del pedido
export interface ItemPedido {
  producto: string;
  nombre: string;
  precio: number;
  cantidad: number;
}

export interface Pedido {
  _id: string;
  usuario: { _id: string; nombre: string; email: string };
  items: ItemPedido[];
  total: number;
  estado: string;
  createdAt: string;
}

// estados que puede tener un pedido
export const ESTADOS_PEDIDO = ['pendiente', 'pagado', 'enviado', 'entregado', 'cancelado'];
