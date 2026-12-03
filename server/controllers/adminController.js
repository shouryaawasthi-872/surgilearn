import BodySystem from '../models/BodySystem.js';
import Disease from '../models/Disease.js';
import Surgery from '../models/Surgery.js';
import Instrument from '../models/Instrument.js';

const MODEL_MAP = {
  bodySystems: BodySystem,
  diseases: Disease,
  surgeries: Surgery,
  instruments: Instrument,
};

export const createItem = async (req, res) => {
  try {
    const Model = MODEL_MAP[req.params.type];
    if (!Model) return res.status(400).json({ message: 'Invalid resource type' });
    const item = await Model.create(req.body);
    res.status(201).json(item);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteItem = async (req, res) => {
  try {
    const Model = MODEL_MAP[req.params.type];
    if (!Model) return res.status(400).json({ message: 'Invalid resource type' });
    await Model.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const bulkImport = async (req, res) => {
  try {
    const { type, items } = req.body;
    const Model = MODEL_MAP[type];
    if (!Model || !Array.isArray(items)) {
      return res.status(400).json({ message: 'Provide valid type and items array' });
    }
    const inserted = await Model.insertMany(items, { ordered: false });
    res.status(201).json({ count: inserted.length });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
