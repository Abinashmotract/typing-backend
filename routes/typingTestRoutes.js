// Add this to your backend routes/typingTestRoutes.js
import express from 'express';
import { saveTestResult, getUserStats } from '../controllers/typingTestController.js';
import { verifyToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/save-result', verifyToken, saveTestResult);
router.get('/stats', verifyToken, getUserStats);

export default router;