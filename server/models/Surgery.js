import mongoose from 'mongoose';

const surgeryStepSchema = new mongoose.Schema(
  {
    order: { type: Number, required: true },
    title: { type: String, required: true },
    explanation: { type: String, required: true },
    simpleExplanation: { type: String, default: '' },
    image: { type: String, default: '' },
    instrumentsUsed: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Instrument' }],
    commonMistakes: [{ type: String }],
    safetyPoints: [{ type: String }],
  },
  { _id: true }
);

const quizQuestionSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['mcq', 'true_false', 'match_instrument'],
      default: 'mcq',
    },
    question: { type: String, required: true },
    options: [{ type: String }],
    correctAnswer: { type: String, required: true },
    hint: { type: String, default: '' },
    explanation: { type: String, default: '' },
  },
  { _id: true }
);

const surgerySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    bodySystem: { type: mongoose.Schema.Types.ObjectId, ref: 'BodySystem', required: true },
    linkedDiseases: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Disease' }],
    purpose: { type: String, required: true },
    simplePurpose: { type: String, default: '' },
    indications: [{ type: String }],
    contraindications: [{ type: String }],
    preOpPreparation: [{ type: String }],
    anesthesiaType: { type: String, default: '' },
    steps: [surgeryStepSchema],
    postOpCare: [{ type: String }],
    risks: [{ type: String }],
    recoveryTimeline: { type: String, default: '' },
    difficultyLevel: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      default: 'Intermediate',
    },
    estimatedStudyTime: { type: Number, default: 20 }, // minutes
    quiz: [quizQuestionSchema],
  },
  { timestamps: true }
);

export default mongoose.model('Surgery', surgerySchema);
