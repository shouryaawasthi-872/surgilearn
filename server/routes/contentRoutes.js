import express from 'express';
import {
  getBodySystems,
  getBodySystemBySlug,
  getDiseaseBySlug,
  getSurgeryBySlug,
  getInstruments,
  getInstrumentBySlug,
  getStats,
  globalSearch,
} from '../controllers/contentController.js';

const router = express.Router();

router.get('/stats', getStats);

router.get('/body-systems', getBodySystems);
router.get('/body-systems/:slug', getBodySystemBySlug);
router.get('/diseases/:slug', getDiseaseBySlug);
router.get('/surgeries/:slug', getSurgeryBySlug);
router.get('/instruments', getInstruments);
router.get('/instruments/:slug', getInstrumentBySlug);
router.get('/search', globalSearch);

export default router;
