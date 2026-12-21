import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  nom: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  motDePasse: { type: String, required: true, select: false },
  role: { type: String, enum: ['admin', 'membre'], default: 'membre' },
}, { timestamps: true });

export default mongoose.model('User', userSchema);