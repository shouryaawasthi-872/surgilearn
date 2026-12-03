import mongoose from 'mongoose';

const diseaseSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    bodySystem: { type: mongoose.Schema.Types.ObjectId, ref: 'BodySystem', required: true },
    organ: { type: mongoose.Schema.Types.ObjectId, ref: 'Organ' },
    overview: { type: String, required: true },
    simpleOverview: { type: String, default: '' },
    causes: [{ type: String }],
    symptoms: [{ type: String }],
    riskFactors: [{ type: String }],
    diagnosis: { type: String, default: '' },
    treatmentOptions: [{ type: String }],
    complications: [{ type: String }],
    prevention: [{ type: String }],
    relatedSurgeries: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Surgery' }],
    images: [{ type: String }],
    references: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model('Disease', diseaseSchema);
