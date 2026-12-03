import BodySystem from '../models/BodySystem.js';
import Organ from '../models/Organ.js';
import Disease from '../models/Disease.js';
import Surgery from '../models/Surgery.js';
import Instrument from '../models/Instrument.js';

export const getBodySystems = async (_req, res) => {
  try {
    const systems = await BodySystem.find()
      .populate('organs', 'name slug')
      .sort({ order: 1, name: 1 });
    res.json(systems);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load body systems', error: error.message });
  }
};

export const getBodySystemBySlug = async (req, res) => {
  try {
    const system = await BodySystem.findOne({ slug: req.params.slug }).populate('organs');
    if (!system) return res.status(404).json({ message: 'Body system not found' });

    const [diseases, surgeries] = await Promise.all([
      Disease.find({ bodySystem: system._id })
        .populate('organ', 'name slug')
        .populate('relatedSurgeries', 'name slug difficultyLevel estimatedStudyTime'),
      Surgery.find({ bodySystem: system._id })
        .populate('linkedDiseases', 'name slug'),
    ]);

    res.json({ system, diseases, surgeries });
  } catch (error) {
    res.status(500).json({ message: 'Failed to load body system', error: error.message });
  }
};

export const getDiseaseBySlug = async (req, res) => {
  try {
    const disease = await Disease.findOne({ slug: req.params.slug })
      .populate('bodySystem', 'name slug')
      .populate('organ', 'name slug')
      .populate('relatedSurgeries', 'name slug difficultyLevel estimatedStudyTime purpose');

    if (!disease) return res.status(404).json({ message: 'Disease not found' });
    res.json(disease);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load disease', error: error.message });
  }
};

export const getSurgeryBySlug = async (req, res) => {
  try {
    const surgery = await Surgery.findOne({ slug: req.params.slug })
      .populate('bodySystem', 'name slug')
      .populate('linkedDiseases', 'name slug')
      .populate('steps.instrumentsUsed', 'name slug category simpleDescription');

    if (!surgery) return res.status(404).json({ message: 'Surgery not found' });
    res.json(surgery);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load surgery', error: error.message });
  }
};

export const getInstruments = async (req, res) => {
  try {
    const { category, q } = req.query;
    const filter = {};
    if (category && category !== 'All') {
      filter.category = category;
    }
    if (q) {
      filter.$or = [
        { name: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
      ];
    }
    const instruments = await Instrument.find(filter)
      .populate('surgeriesUsedIn', 'name slug')
      .sort({ name: 1 });
    res.json(instruments);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load instruments', error: error.message });
  }
};

export const getInstrumentBySlug = async (req, res) => {
  try {
    const instrument = await Instrument.findOne({ slug: req.params.slug })
      .populate('surgeriesUsedIn', 'name slug difficultyLevel')
      .populate('similarInstruments', 'name slug category description howItIsUsed handlingAndSterilization');

    if (!instrument) return res.status(404).json({ message: 'Instrument not found' });
    res.json(instrument);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load instrument', error: error.message });
  }
};

export const getStats = async (_req, res) => {
  try {
    const [bodySystems, diseases, surgeries, instruments] = await Promise.all([
      BodySystem.countDocuments(),
      Disease.countDocuments(),
      Surgery.countDocuments(),
      Instrument.countDocuments(),
    ]);
    res.json({ bodySystems, diseases, surgeries, instruments });
  } catch (error) {
    res.status(500).json({ message: 'Failed to load stats', error: error.message });
  }
};

export const globalSearch = async (req, res) => {
  try {
    const q = (req.query.q || '').trim();
    if (!q) return res.json({ diseases: [], surgeries: [], instruments: [] });

    const regex = new RegExp(q, 'i');
    const [diseases, surgeries, instruments] = await Promise.all([
      Disease.find({ $or: [{ name: regex }, { overview: regex }] })
        .select('name slug')
        .limit(5),
      Surgery.find({ $or: [{ name: regex }, { purpose: regex }] })
        .select('name slug difficultyLevel')
        .limit(5),
      Instrument.find({ $or: [{ name: regex }, { category: regex }, { description: regex }] })
        .select('name slug category')
        .limit(5),
    ]);

    res.json({ diseases, surgeries, instruments });
  } catch (error) {
    res.status(500).json({ message: 'Search failed', error: error.message });
  }
};
