import Evenement from '../models/Evenement.js';
import Atelier from '../models/Atelier.js';
import Avis from '../models/Avis.js';

const introuvable = (res) => res.status(404).json({ message: 'Événement introuvable' });

// Empêche de modifier "participants" via le formulaire
const champs = (body = {}) => {
  const { titre, description, date, lieu, capacite } = body;
  return { titre, description, date, lieu, capacite };
};

export const lister = async (req, res) => {
  res.json(await Evenement.find().select('-participants').sort('date'));
};

export const detail = async (req, res) => {
  const ev = await Evenement.findById(req.params.id).populate('participants', 'nom');
  if (!ev) return introuvable(res);
  res.json(ev);
};

export const creer = async (req, res) => {
  res.status(201).json(await Evenement.create(champs(req.body)));
};

export const modifier = async (req, res) => {
  const ev = await Evenement.findByIdAndUpdate(req.params.id, champs(req.body), {
    returnDocument: 'after',
    runValidators: true,
  });
  if (!ev) return introuvable(res);
  res.json(ev);
};

export const supprimer = async (req, res) => {
  const ev = await Evenement.findByIdAndDelete(req.params.id);
  if (!ev) return introuvable(res);
  await Atelier.deleteMany({ evenement: ev._id });
  await Avis.deleteMany({ evenement: ev._id });
  res.json({ message: 'Événement supprimé' });
};

export const participer = async (req, res) => {
  const ev = await Evenement.findOneAndUpdate(
    {
      _id: req.params.id,
      participants: { $ne: req.user._id }, // pas déjà inscrit
      $expr: { $lt: [{ $size: '$participants' }, '$capacite'] }, // places libres
    },
    { $addToSet: { participants: req.user._id } },
    { returnDocument: 'after' }
  );
  if (!ev) {
    return res.status(400).json({ message: 'Inscription impossible (introuvable, complet ou déjà inscrit)' });
  }
  res.json(ev);
};

export const annuler = async (req, res) => {
  const ev = await Evenement.findByIdAndUpdate(
    req.params.id,
    { $pull: { participants: req.user._id } },
    { returnDocument: 'after' }
  );
  if (!ev) return introuvable(res);
  res.json(ev);
};