// roles que existen en el sistema
export enum Rol { Admin = 'admin', Cliente = 'cliente' }

export interface Usuario { id: string; nombre: string; email: string; rol: Rol; }
export interface AuthResponse { token: string; user: Usuario; }
