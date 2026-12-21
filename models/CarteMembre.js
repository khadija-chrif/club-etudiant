import mongoose from 'mongoose';

const carteSchema = new mongoose.Schema({
  numero: { type: String, required: true, unique: true },
  dateAdhesion: { type: Date, default: Date.now },
  telephone: String,
  filiere: String,
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
});

export default mongoose.model('CarteMembre', carteSchema);