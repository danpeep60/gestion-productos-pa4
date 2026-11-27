'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function RegistroPage() {
  const { registrar } = useAuth();
  const router = useRouter();

  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const enviar = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    // validacion en el frontend
    if (nombre.trim().length < 3) {
      setError('El nombre debe tener al menos 3 caracteres');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Ingresa un correo válido');
      return;
    }
    if (password.length < 6) {
      setError('La contraseña debe tener mínimo 6 caracteres');
      return;
    }

    setCargando(true);
    try {
      await registrar(nombre, email, password);
      router.push('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo completar el registro');
      setCargando(false);
    }
  };

  return (
    <div className="mx-auto" style={{ maxWidth: '420px' }}>
      <h2 className="mb-3">Crear cuenta</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={enviar} className="row g-3">
        <div className="col-12">
          <label className="form-label">Nombre *</label>
          <input type="text" className="form-control" value={nombre} onChange={(e) => setNombre(e.target.value)} />
        </div>
        <div className="col-12">
          <label className="form-label">Correo *</label>
          <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="col-12">
          <label className="form-label">Contraseña *</label>
          <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <div className="col-12">
          <button type="submit" className="btn btn-success w-100" disabled={cargando}>
            {cargando ? 'Registrando...' : 'Registrarme'}
          </button>
          <p className="mt-3 mb-0 text-center">
            ¿Ya tienes cuenta? <Link href="/login">Inicia sesión</Link>
          </p>
        </div>
      </form>
    </div>
  );
}
