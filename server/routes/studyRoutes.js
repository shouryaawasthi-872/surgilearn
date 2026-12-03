import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  toggleBookmark,
  saveNote,
  toggleUnderstood,
  recordView,
  saveQuizResult,
  getStudyData,
} from '../controllers/studyController.js';

const router = express.Router();

router.use(protect);
router.get('/me', getStudyData);
router.post('/bookmark', toggleBookmark);
router.post('/note', saveNote);
router.post('/understood', toggleUnderstood);
router.post('/view', recordView);
router.post('/quiz', saveQuizResult);

export default router;
