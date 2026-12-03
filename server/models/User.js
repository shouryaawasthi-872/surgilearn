import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6, select: false },
    role: { type: String, enum: ['student', 'admin'], default: 'student' },
    progress: {
      completedSections: [{ type: String }],
      completedSurgeries: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Surgery' }],
      studyMinutes: { type: Number, default: 0 },
      recentlyViewed: [
        {
          itemType: { type: String, enum: ['bodySystem', 'disease', 'surgery', 'instrument'] },
          itemId: { type: mongoose.Schema.Types.ObjectId },
          title: { type: String },
          slug: { type: String },
          viewedAt: { type: Date, default: Date.now },
        },
      ],
    },
    bookmarks: [
      {
        itemType: { type: String, enum: ['bodySystem', 'disease', 'surgery', 'instrument'] },
        itemId: { type: mongoose.Schema.Types.ObjectId },
        title: { type: String },
        slug: { type: String },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    notes: [
      {
        itemType: { type: String },
        itemId: { type: mongoose.Schema.Types.ObjectId },
        content: { type: String },
        updatedAt: { type: Date, default: Date.now },
      },
    ],
    quizHistory: [
      {
        surgeryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Surgery' },
        score: { type: Number },
        total: { type: Number },
        completedAt: { type: Date, default: Date.now },
      },
    ],
    badges: [{ type: String }],
    streak: {
      current: { type: Number, default: 0 },
      longest: { type: Number, default: 0 },
      lastStudyDate: { type: Date },
    },
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare candidate password with stored hash
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model('User', userSchema);
