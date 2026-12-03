import mongoose from 'mongoose';

const instrumentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: [
        'Cutting',
        'Grasping',
        'Retracting',
        'Suturing',
        'Suction',
        'Imaging',
        'Monitoring',
        'Microsurgical',
        'Other',
      ],
    },
    image: { type: String, default: '' },
    model3dUrl: { type: String, default: '' },
    description: { type: String, required: true },
    simpleDescription: { type: String, default: '' },
    howItIsUsed: { type: String, required: true },
    surgeriesUsedIn: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Surgery' }],
    handlingAndSterilization: { type: String, default: '' },
    commonVariants: [{ type: String }],
    similarInstruments: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Instrument' }],
  },
  { timestamps: true }
);

export default mongoose.model('Instrument', instrumentSchema);
