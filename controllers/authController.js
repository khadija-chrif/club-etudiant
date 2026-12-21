import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const creerToken = (user) =>
  jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

const profil = (user) => ({ id: user._id, nom: user.nom, email: user.email, role: user.role });

export const register = async (req, res) => {
  try {
    const { nom, email, motDePasse } = req.body || {};
    if (!nom || typeof email !== 'string' || typeof motDePasse !== 'string' || motDePasse.length < 8) {
      return res.status(400).json({ message: 'Nom, email et mot de passe (8 caractères min.) requis' });
    }
    if (await User.findOne({ email })) {
      return res.status(409).json({ message: 'Email déjà utilisé' });
    }
    const hash = await bcrypt.hash(motDePasse, 10);
    const user = await User.create({ nom, email, motDePasse: hash });
    res.status(201).json({ token: creerToken(user), user: profil(user) });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, motDePasse } = req.body || {};
    if (typeof email !== 'string' || typeof motDePasse !== 'string') {
      return res.status(400).json({ message: 'Email et mot de passe requis' });
    }
    const user = await User.findOne({ email }).select('+motDePasse');
    if (!user || !(await bcrypt.compare(motDePasse, user.motDePasse))) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect' });
    }
    res.json({ token: creerToken(user), user: profil(user) });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
};