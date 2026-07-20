import express from 'express';
import { login } from '../controllers/authController';

const router = express.Router();

router.post('/', login); // Changed from /login to / to match /api/login in server.ts

export default router;
