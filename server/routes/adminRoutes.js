import express from 'express';
import multer from 'multer';
import { protect, adminOnly } from '../middleware/auth.js';
import { createItem, deleteItem, bulkImport } from '../controllers/adminController.js';

const upload = multer({ dest: 'uploads/' });
const router = express.Router();

router.use(protect, adminOnly);

router.post('/upload', upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
  res.json({ filename: req.file.filename, path: `/uploads/${req.file.filename}` });
});

router.post('/bulk-import', bulkImport);
router.post('/:type', createItem);
router.delete('/:type/:id', deleteItem);

export default router;
