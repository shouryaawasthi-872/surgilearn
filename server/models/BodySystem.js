import mongoose from 'mongoose';

const bodySystemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, required: true },
    simpleDescription: { type: String, default: '' },
    icon: { type: String, default: 'Activity' },
    image: { type: String, default: '' },
    organs: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Organ' }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('BodySystem', bodySystemSchema);
