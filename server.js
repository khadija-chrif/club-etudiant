import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/authRoutes.js';
import evenementRoutes from './routes/evenementRoutes.js';

const app = express();

app.use(cors());
app.use(express.json()); // lit le JSON envoyé par le client
app.use('/api/evenements', evenementRoutes);
app.use('/api/auth', authRoutes);
app.use((err, req, res, next) => {
  const invalide = err.name === 'ValidationError' || err.name === 'CastError';
  res.status(invalide ? 400 : 500).json({ message: invalide ? 'Données invalides' : 'Erreur serveur' });
});

app.get('/', (req, res) => {
  res.json({ message: 'API Club Étudiant en marche' });
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connecté');
    app.listen(PORT, () => console.log(`Serveur sur http://localhost:${PORT}`));
  })
  .catch((err) => console.error('Erreur MongoDB :', err.message));