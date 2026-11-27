import mongoose from 'mongoose';

// conecta con MongoDB usando la cadena del archivo .env
export const conectarDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI as string);
    console.log('MongoDB conectado');
  } catch (error: any) {
    console.error('Error al conectar con MongoDB:', error.message);
    process.exit(1);
  }
};
