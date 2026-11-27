// tipos que comparten las paginas de la tienda

export interface Producto {
  _id: string;
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
  descripcion?: string;
  imagen?: string;
}

export interface ItemPedido {
  producto: string;
  nombre: string;
  precio: number;
  cantidad: number;
}

export interface Pedido {
  _id: string;
  items: ItemPedido[];
  total: number;
  estado: string;
  createdAt: string;
}

export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  rol: 'admin' | 'cliente';
}
