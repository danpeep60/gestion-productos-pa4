'use client';

import { createContext, useCallback, useContext, useEffect, useState, ReactNode } from 'react';
import { peticion } from '@/services/api';
import { Usuario } from '@/services/tipos';

interface AuthContextType {
  user: Usuario | null;
  token: string | null;
  cargando: boolean;
  login: (email: string, password: string) => Promise<void>;
  registrar: (nombre: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

interface RespuestaAuth {
  token: string;
  user: Usuario;
}

const AuthContext = createContext<AuthContextType | null>(null);

// revisa que el token exista y no haya vencido
const tokenVigente = (token: string | null): boolean => {
  if (!token) return false;
  try {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const payload = JSON.parse(atob(base64));
    return payload.exp * 1000 > Date.now();
  } catch {
    return false;
  }
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Usuario | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [cargando, setCargando] = useState(true);

  // al cargar la pagina se lee la sesion guardada en el navegador
  // (se hace dentro de useEffect porque en el servidor no existe localStorage)
  useEffect(() => {
    const t = localStorage.getItem('token');
    const u = localStorage.getItem('user');

    if (t && u && tokenVigente(t)) {
      setToken(t);
      setUser(JSON.parse(u));
    } else {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    setCargando(false);
  }, []);

  // guarda la sesion en el navegador y en el estado
  const guardarSesion = (datos: RespuestaAuth) => {
    localStorage.setItem('token', datos.token);
    localStorage.setItem('user', JSON.stringify(datos.user));
    setToken(datos.token);
    setUser(datos.user);
  };

  const login = async (email: string, password: string) => {
    const datos = await peticion<RespuestaAuth>('/auth/login', {
      metodo: 'POST',
      cuerpo: { email, password },
    });
    guardarSesion(datos);
  };

  const registrar = async (nombre: string, email: string, password: string) => {
    const datos = await peticion<RespuestaAuth>('/auth/register', {
      metodo: 'POST',
      cuerpo: { nombre, email, password },
    });
    guardarSesion(datos);
  };

  // useCallback evita que la funcion cambie en cada render (asi no se repiten los useEffect)
  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, cargando, login, registrar, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// hook para usar la sesion en cualquier componente
export function useAuth(): AuthContextType {
  const contexto = useContext(AuthContext);
  if (!contexto) throw new Error('useAuth debe usarse dentro de AuthProvider');
  return contexto;
}
