import mongoose from 'mongoose';

const avisSchema = new mongoose.Schema({
  note: { type: Number, required: true, min: 1, max: 5 },
  commentaire: String,
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  evenement: { type: mongoose.Schema.Types.ObjectId, ref: 'Evenement', required: true },
}, { timestamps: true });

avisSchema.index({ user: 1, evenement: 1 }, { unique: true });

export default mongoose.model('Avis', avisSchema);