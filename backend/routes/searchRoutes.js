import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { searchAlumni } from '../controllers/searchController.js';

const router = express.Router();

router.get('/search', authMiddleware, searchAlumni);

export default router;


