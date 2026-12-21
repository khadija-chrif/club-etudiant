import mongoose from 'mongoose';

const atelierSchema = new mongoose.Schema({
  titre: { type: String, required: true },
  animateur: String,
  horaire: String,
  salle: String,
  evenement: { type: mongoose.Schema.Types.ObjectId, ref: 'Evenement', required: true },
});

export default mongoose.model('Atelier', atelierSchema);