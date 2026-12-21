import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/authRoutes.js';


const app = express();

app.use(cors());
app.use(express.json()); // lit le JSON envoyé par le client
app.use('/api/auth', authRoutes);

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