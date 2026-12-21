import mongoose from 'mongoose';

const evenementSchema = new mongoose.Schema({
  titre: { type: String, required: true },
  description: String,
  date: { type: Date, required: true },
  lieu: { type: String, required: true },
  capacite: { type: Number, required: true, min: 1 },
  participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true });

export default mongoose.model('Evenement', evenementSchema);