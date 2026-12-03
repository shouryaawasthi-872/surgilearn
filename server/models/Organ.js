import mongoose from 'mongoose';

const organSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    bodySystem: { type: mongoose.Schema.Types.ObjectId, ref: 'BodySystem', required: true },
    description: { type: String, required: true },
    simpleDescription: { type: String, default: '' },
    functions: [{ type: String }],
    image: { type: String, default: '' },
    model3dUrl: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('Organ', organSchema);
