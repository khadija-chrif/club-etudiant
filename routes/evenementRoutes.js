import express from 'express';
import * as c from '../controllers/evenementController.js';
import { protect, admin } from '../middlewares/auth.js';

const router = express.Router();

router.get('/', c.lister);
router.get('/:id', protect, c.detail);
router.post('/', protect, admin, c.creer);
router.put('/:id', protect, admin, c.modifier);
router.delete('/:id', protect, admin, c.supprimer);
router.post('/:id/participer', protect, c.participer);
router.delete('/:id/participer', protect, c.annuler);

export default router;