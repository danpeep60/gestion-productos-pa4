import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { CarritoProvider } from '@/context/CarritoContext';
import Navbar from '@/components/Navbar';

// next/font descarga y optimiza la fuente automaticamente
const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'TecnoTienda | Productos tecnológicos',
  description: 'Tienda virtual de productos tecnológicos: laptops, accesorios y audio.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
        />
      </head>
      <body className={inter.className}>
        {/* los contextos envuelven toda la aplicacion */}
        <AuthProvider>
          <CarritoProvider>
            <Navbar />
            <main className="container my-4">{children}</main>
          </CarritoProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
