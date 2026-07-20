import express from 'express';
import { getServices, createService } from '../controllers/serviceController';
import { authMiddleware, adminMiddleware } from '../middleware/auth';

const router = express.Router();

// Public route
router.get('/', getServices);

// Admin only route
router.post('/', createService);

export default router;
